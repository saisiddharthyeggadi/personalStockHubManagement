import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import {
  StatusBadgeKind,
  StatusBadgeValue,
} from '../../core/models/item.model';
import { StockStatusLabelPipe } from '../../items/pipes/stock-status-label.pipe';

@Component({
  selector: 'app-status-badge',
  imports: [StockStatusLabelPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './status-badge.scss',
  templateUrl: './status-badge.html',
})
export class StatusBadge {
  readonly kind = input.required<StatusBadgeKind>();
  readonly status = input.required<StatusBadgeValue>();
  readonly discontinued = input(false);

  protected readonly tone = computed(() => {
    if (this.kind() === 'stock' && this.discontinued()) {
      return 'discontinued';
    }

    if (this.kind() === 'request') {
      switch (this.status()) {
        case 'PENDING':
          return 'pending';
        case 'APPROVED':
          return 'approved';
        case 'ISSUED':
          return 'issued';
        case 'REJECTED':
          return 'rejected';
        case 'CANCELLED':
          return 'cancelled';
        default:
          return 'unknown';
      }
    }

    if (this.kind() === 'movement') {
      switch (this.status()) {
        case 'INBOUND':
          return 'inbound';
        case 'OUTBOUND':
          return 'outbound';
        default:
          return 'unknown';
      }
    }

    switch (this.status()) {
      case 'IN_STOCK':
        return 'adequate';
      case 'LOW':
        return 'low';
      case 'OUT':
        return 'out';
      default:
        return 'unknown';
    }
  });
}
