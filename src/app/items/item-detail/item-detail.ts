import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ITEMS } from '../data/items.data';
import { QuantityPipe } from '../pipes/quantity.pipe';
import { StatusBadge } from '../../shared/status-badge/status-badge';
import { PageHeader } from '../../layout/page-header/page-header';

@Component({
  selector: 'app-item-detail',
  imports: [DecimalPipe, QuantityPipe, RouterLink, StatusBadge, PageHeader],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './item-detail.html',
  styleUrl: './item-detail.scss',
})
export class ItemDetail {
  private readonly router = inject(Router);
  readonly id = input<string>();
  protected readonly item = computed(() => {
    const routeId = this.id();
    if (routeId === undefined || routeId.trim() === '') {
      return undefined;
    }

    const numericId = Number(routeId);
    if (!Number.isInteger(numericId) || numericId < 1) {
      return undefined;
    }

    return ITEMS.find((candidate) => candidate.id === numericId);
  });
  private readonly routeEffect = effect(() => {
    const routeId = this.id();
    if (routeId === undefined) {
      return;
    }

    if (this.item() === undefined) {
      void this.router.navigate(['/not-found']);
    }
  });
}
