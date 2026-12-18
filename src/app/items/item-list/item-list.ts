import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { inject } from '@angular/core';
import { Item } from '../../core/models/item.model';
import { PageHeader } from '../../layout/page-header/page-header';
import { ITEMS } from '../data/items.data';
import { Pagination } from '../../shared/pagination/pagination';
import { ItemTable } from '../item-table/item-table';

@Component({
  selector: 'app-item-list',
  imports: [PageHeader, Pagination, ItemTable],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './item-list.html',
  styleUrl: './item-list.scss',
})
export class ItemList {
  private readonly router = inject(Router);
  readonly items = input<readonly Item[] | null>(ITEMS);

  private readonly itemSource = computed(() => this.items() ?? ITEMS);
  protected readonly totalItems = computed(() => this.itemSource().length);
  protected readonly totalPages = computed(() => Math.ceil(this.totalItems() / 10));
  private readonly requestedPage = signal(1);
  protected readonly currentPage = computed(() =>
    Math.min(this.requestedPage(), Math.max(this.totalPages(), 1)),
  );
  protected readonly from = computed(() =>
    this.totalItems() === 0 ? 0 : (this.currentPage() - 1) * 10 + 1,
  );
  protected readonly to = computed(() => Math.min(this.currentPage() * 10, this.totalItems()));
  protected readonly visibleItems = computed(() =>
    this.itemSource().slice(this.from() - 1, this.to()),
  );
  protected readonly requestedItemCode = signal<string | null>(null);

  protected goToPage(page: number): void {
    if (Number.isInteger(page) && page >= 1 && page <= this.totalPages()) {
      this.requestedPage.set(page);
    }
  }

  protected handleRequest(item: Item): void {
    this.requestedItemCode.set(item.itemCode);
    void this.router.navigate(['/requests/new'], { queryParams: { itemId: item.id } });
  }
}
