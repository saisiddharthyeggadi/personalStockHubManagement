import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Item } from '../../core/models/item.model';
import { QuantityPipe } from '../pipes/quantity.pipe';
import { StatusBadge } from '../../shared/status-badge/status-badge';

@Component({
  selector: 'app-item-table',
  imports: [DecimalPipe, QuantityPipe, StatusBadge, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './item-table.html',
  styleUrl: './item-table.scss',
})
export class ItemTable {
  readonly items = input.required<Item[]>();
  readonly requestItem = output<Item>();

  protected isRequestEligible(item: Item): boolean {
    return item.status === 'ACTIVE' && item.availableQuantity >= 1;
  }
}
