import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FEATURED_COURSES } from '../../../../core/data/courses.data';
import { LEARNING_PATHS } from '../../../../core/data/learning-paths.data';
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

  /** Indicadores derivados do catálogo real, sem números simulados. */
  protected readonly highlights = [
    { value: String(FEATURED_COURSES.length), label: 'cursos para começar' },
    { value: String(LEARNING_PATHS.length), label: 'trilhas guiadas' },
    { value: '100%', label: 'gratuito' },
  ];
}
