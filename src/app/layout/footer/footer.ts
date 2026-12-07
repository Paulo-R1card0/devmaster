import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TECHNOLOGIES } from '../../core/data/catalog-taxonomy.data';
import { LEARNING_PATHS } from '../../core/data/learning-paths.data';
import { ACADEMIC_NAV_LINKS, MAIN_NAV_LINKS } from '../../core/data/navigation.data';
import { Logo } from '../../shared/components/logo/logo';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Logo],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Footer {
  protected readonly links = [...MAIN_NAV_LINKS, ...ACADEMIC_NAV_LINKS];
  protected readonly technologies = TECHNOLOGIES;
  protected readonly paths = LEARNING_PATHS;
  protected readonly year = new Date().getFullYear();
}
