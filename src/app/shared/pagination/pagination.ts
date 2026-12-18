import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-pagination',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './pagination.scss',
  templateUrl: './pagination.html',
})
export class Pagination {
  readonly currentPage = input.required<number>();
  readonly totalPages = input.required<number>();
  readonly pageChange = output<number>();

  private readonly hasValidRange = computed(() => {
    const currentPage = this.currentPage();
    const totalPages = this.totalPages();
    return (
      Number.isInteger(currentPage) &&
      Number.isInteger(totalPages) &&
      currentPage >= 1 &&
      totalPages >= 1 &&
      currentPage <= totalPages
    );
  });

  protected readonly pageNumbers = computed(() => {
    const currentPage = this.currentPage();
    const totalPages = this.totalPages();

    if (!this.hasValidRange()) {
      return [];
    }

    const count = Math.min(totalPages, 5);
    const start = Math.max(1, Math.min(currentPage - 2, totalPages - count + 1));
    return Array.from({ length: count }, (_, index) => start + index);
  });

  protected readonly canGoPrevious = computed(
    () => this.hasValidRange() && this.currentPage() > 1,
  );
  protected readonly canGoNext = computed(
    () => this.hasValidRange() && this.currentPage() < this.totalPages(),
  );

  protected requestPage(page: number): void {
    const totalPages = this.totalPages();
    if (!Number.isInteger(page) || !Number.isInteger(totalPages) || page < 1 || page > totalPages) {
      return;
    }

    this.pageChange.emit(page);
  }
}
