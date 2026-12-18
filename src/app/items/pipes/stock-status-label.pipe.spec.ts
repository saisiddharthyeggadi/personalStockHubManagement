import { StockStatusLabelPipe } from './stock-status-label.pipe';

describe('StockStatusLabelPipe', () => {
  const pipe = new StockStatusLabelPipe();

  it.each([
    ['IN_STOCK', '適正'],
    ['LOW', '在庫少'],
    ['OUT', '在庫切れ'],
  ])('maps %s to %s', (status, label) => {
    expect(pipe.transform(status)).toBe(label);
  });

  it('returns a visible unknown label for an unexpected status', () => {
    expect(pipe.transform('UNKNOWN_STATUS')).toBe('不明（UNKNOWN_STATUS）');
  });
});
