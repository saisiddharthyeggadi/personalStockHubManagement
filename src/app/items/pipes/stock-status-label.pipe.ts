import { Pipe, PipeTransform } from '@angular/core';

/** STEP2 static-screen mapping only; these labels do not confirm API literals. */
@Pipe({
  name: 'stockStatusLabel',
  standalone: true,
})
export class StockStatusLabelPipe implements PipeTransform {
  transform(status: string): string {
    switch (status) {
      case 'IN_STOCK':
        return '適正';
      case 'LOW':
        return '在庫少';
      case 'OUT':
        return '在庫切れ';
      default:
        return `不明（${status}）`;
    }
  }
}
