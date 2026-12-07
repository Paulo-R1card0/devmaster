import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';
import { CodeFiles } from '../../../../core/models/exercise.model';
import { ProgressService } from '../../../../core/services/progress.service';
import { CodeWorkspace } from '../../../../shared/components/code-workspace/code-workspace';
import { LessonContext } from '../../lesson-context';
import { labStarter } from './lab-starters';

const SAVE_DELAY_MS = 600;

const sameFiles = (a: CodeFiles, b: CodeFiles) =>
  (['html', 'css', 'javascript'] as const).every((k) => (a[k] ?? '') === (b[k] ?? ''));

/**
 * Aba "Laboratório": espaço livre para escrever HTML, CSS e JavaScript.
 * O rascunho é salvo por aula, no perfil local ativo.
 */
@Component({
  selector: 'app-lab-panel',
  imports: [CodeWorkspace],
  templateUrl: './lab-panel.html',
  styleUrl: './lab-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LabPanel {
  protected readonly context = inject(LessonContext);
  private readonly progress = inject(ProgressService);

  protected readonly profile = this.progress.activeProfile;
  protected readonly draftKey = computed(() => {
    const course = this.context.course();
    const location = this.context.location();
    return course && location ? `${course.slug}/${location.current.lesson.slug}` : '';
  });
  protected readonly starter = computed(() => labStarter(this.context.course()?.slug ?? ''));
  protected readonly files = signal<CodeFiles>({});
  protected readonly loadedKey = signal('');
  protected readonly saved = signal(false);

  private saveTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.context.wide.set(true);
    const destroyRef = inject(DestroyRef);
    destroyRef.onDestroy(() => {
      this.flush();
      this.context.wide.set(false);
    });

    // Carrega o rascunho da aula (ou o código inicial) quando a aula muda.
    effect(() => {
      const key = this.draftKey();
      if (!key) return;
      untracked(() => {
        this.flush();
        const draft = this.progress.labDraft(key);
        this.files.set(draft ? { ...draft } : { ...this.starter() });
        this.saved.set(!!draft);
        this.loadedKey.set(key);
      });
    });
  }

  protected onFilesChange(files: CodeFiles): void {
    this.files.set(files);
    clearTimeout(this.saveTimer);
    this.saveTimer = setTimeout(() => this.save(), SAVE_DELAY_MS);
  }

  private flush(): void {
    if (this.saveTimer) {
      clearTimeout(this.saveTimer);
      this.saveTimer = undefined;
      this.save();
    }
  }

  private save(): void {
    this.saveTimer = undefined;
    const key = this.loadedKey();
    if (!key) return;
    if (sameFiles(this.files(), this.starter())) {
      this.progress.clearLabDraft(key);
      this.saved.set(false);
    } else {
      this.progress.saveLabDraft(key, this.files());
      this.saved.set(true);
      // Registro de uso: só ao salvar (com atraso), no máximo um evento por aula por dia.
      const [course, lesson] = key.split('/');
      this.progress.recordLabUse(course, lesson);
    }
  }
}
