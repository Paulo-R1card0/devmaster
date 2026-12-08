import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { bloomInfo } from '../../../core/academic/bloom';
import {
  COMPETENCY_STATE_LABELS,
  competencyStatus,
} from '../../../core/academic/competency-status';
import { PROJECT_LEVEL_LABELS } from '../../../core/academic/projects';
import { curriculumCourse } from '../../../core/academic/curriculum';
import { ACADEMIC_DISCLAIMER, ASSESSMENT_FORMAT_LABELS } from '../../../core/academic/methodology';
import {
  REFERENCE_KIND_LABELS,
  isReferencePending,
  referencesCheckNote,
  referenceKind,
} from '../../../core/academic/references';
import { PUBLISHED_LESSONS } from '../../../core/data/lessons/published-lessons';
import { AssessmentFormat, BloomLevel, Competency } from '../../../core/models/academic.model';
import { ExerciseService } from '../../../core/services/exercise.service';
import { ProgressService } from '../../../core/services/progress.service';
import { lessonPath } from '../../study/utils/lesson-navigation';
import { RubricTable } from '../rubric-table/rubric-table';

/**
 * Plano de ensino de um curso: identificação, ementa, objetivos,
 * competências, conteúdo programático por módulo, avaliação, projetos com
 * rubricas e bibliografia. A situação das competências vem do progresso do
 * perfil local ativo.
 */
@Component({
  selector: 'app-syllabus-page',
  imports: [RouterLink, RubricTable],
  templateUrl: './syllabus-page.html',
  styleUrl: './syllabus-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SyllabusPage {
  private readonly progress = inject(ProgressService);
  private readonly exerciseService = inject(ExerciseService);

  readonly slug = input.required<string>();

  protected readonly data = computed(() => curriculumCourse(this.slug()));
  protected readonly published = computed(() => new Set(PUBLISHED_LESSONS[this.slug()] ?? []));
  protected readonly disclaimer = ACADEMIC_DISCLAIMER;
  protected readonly checkNote = referencesCheckNote();
  protected readonly pending = isReferencePending;
  protected readonly stateLabels = COMPETENCY_STATE_LABELS;
  protected readonly levelLabels = PROJECT_LEVEL_LABELS;

  /** Títulos e aulas dos exercícios, para os links da consolidação. */
  private readonly exercises = rxResource({
    params: () => this.slug(),
    stream: ({ params }) => this.exerciseService.getCourseExercises(params),
  });

  protected readonly exerciseInfo = computed(() => {
    const data = this.data();
    const map = new Map<string, { title: string; path: string[] }>();
    if (!data) return map;
    for (const e of this.exercises.value() ?? []) {
      const module = data.course.modules.find((m) =>
        m.lessons.some((l) => l.slug === e.lessonSlug),
      );
      const lesson = module?.lessons.find((l) => l.slug === e.lessonSlug);
      if (module && lesson) {
        map.set(e.id, {
          title: e.title,
          path: [...lessonPath(data.course.slug, module.number, lesson.number), 'exercicios', e.id],
        });
      }
    }
    return map;
  });

  private readonly facts = computed(() => ({
    exercises: this.progress.exercises(),
    exerciseViews: this.progress.exerciseViews(),
  }));

  protected status(competency: Competency) {
    return competencyStatus(competency, this.facts());
  }

  protected bloom(level: BloomLevel): string {
    return bloomInfo(level).label;
  }

  protected format(id: AssessmentFormat): string {
    return ASSESSMENT_FORMAT_LABELS[id];
  }

  protected kind(url: string): string {
    return REFERENCE_KIND_LABELS[referenceKind(url)];
  }

  protected lessonLink(module: number, lesson: number): string[] {
    return lessonPath(this.slug(), module, lesson);
  }
}
