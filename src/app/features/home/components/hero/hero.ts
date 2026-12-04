import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LEARNING_PATHS } from '../../../../core/data/learning-paths.data';
import { CourseService } from '../../../../core/services/course.service';
import { Icon } from '../../../../shared/components/icon/icon';
import { HERO_CODE_SAMPLE } from './code-sample';

@Component({
  selector: 'app-hero',
  imports: [RouterLink, Icon],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly codeLines = HERO_CODE_SAMPLE;

  private readonly courseCount = toSignal(
    inject(CourseService)
      .getCourses()
      .pipe(map((courses) => courses.length)),
  );

  /** Indicadores derivados do catálogo real, sem números simulados. */
  protected readonly highlights = computed(() => {
    const count = this.courseCount();
    return [
      ...(count === undefined ? [] : [{ value: String(count), label: 'cursos disponíveis' }]),
      { value: String(LEARNING_PATHS.length), label: 'trilhas guiadas' },
      { value: '100%', label: 'gratuito' },
    ];
  });
}
