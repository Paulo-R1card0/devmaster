import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Icon } from '../../../../shared/components/icon/icon';
import { SectionHeader } from '../../../../shared/components/section-header/section-header';
import { DIFFERENTIALS } from './differentials.data';

@Component({
  selector: 'app-differentials',
  imports: [Icon, SectionHeader],
  templateUrl: './differentials.html',
  styleUrl: './differentials.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Differentials {
  protected readonly items = DIFFERENTIALS;
}
