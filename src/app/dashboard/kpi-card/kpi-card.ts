import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type KpiTone = 'default' | 'warning' | 'danger' | 'info';

@Component({
  selector: 'app-kpi-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './kpi-card.scss',
  templateUrl: './kpi-card.html',
  host: { '[class]': 'tone()' },
})
export class KpiCard {
  readonly label = input.required<string>();
  readonly value = input.required<number>();
  readonly unit = input('');
  readonly tone = input<KpiTone>('default');
  readonly badge = input('');
}
