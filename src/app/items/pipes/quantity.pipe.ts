import { formatNumber } from '@angular/common';
import { LOCALE_ID, Pipe, PipeTransform, inject } from '@angular/core';

@Pipe({
  name: 'quantity',
  standalone: true,
})
export class QuantityPipe implements PipeTransform {
  private readonly locale = inject(LOCALE_ID);

  transform(value: number, unit: string): string {
    if (!Number.isFinite(value)) {
      return '不明';
    }

    return `${formatNumber(value, this.locale, '1.0-0')} ${unit}`;
  }
}
