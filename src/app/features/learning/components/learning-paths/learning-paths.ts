import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LEARNING_PATHS } from '../../../../core/data/learning-paths.data';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { LearningPathCard } from '../learning-path-card/learning-path-card';

@Component({
  selector: 'app-learning-paths',
  imports: [SectionHeader, LearningPathCard],
  template: `
    <section class="section section--alt" id="trilhas" aria-labelledby="trilhas-titulo">
      <div class="container">
        <app-section-header
          eyebrow="Trilhas de aprendizagem"
          title="Um caminho claro do primeiro código à vaga"
          description="Cada trilha organiza os estudos em uma sequência lógica, para você saber exatamente o que aprender a seguir."
          titleId="trilhas-titulo"
        />
        <ul class="paths-grid" role="list">
          @for (path of paths; track path.id; let i = $index) {
            <li><app-learning-path-card [path]="path" [position]="i + 1" /></li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    @use 'tokens' as *;
    @use 'mixins' as *;

    :host {
      display: block;
    }

    .paths-grid {
      display: grid;
      gap: $space-5;

      @include bp-up(md) {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      @include bp-up(lg) {
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: $space-6;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LearningPaths {
  protected readonly paths = LEARNING_PATHS;
}
