import { ITEMS } from './items.data';

describe('ITEMS fixture', () => {
  it('contains at least 20 records with unique stable IDs and item codes', () => {
    expect(ITEMS.length).toBeGreaterThanOrEqual(20);
    expect(new Set(ITEMS.map((item) => item.id)).size).toBe(ITEMS.length);
    expect(new Set(ITEMS.map((item) => item.itemCode)).size).toBe(ITEMS.length);
  });

  it('includes all stock states, discontinued items, and pending requests', () => {
    expect(ITEMS.some((item) => item.stockStatus === 'IN_STOCK')).toBe(true);
    expect(ITEMS.some((item) => item.stockStatus === 'LOW')).toBe(true);
    expect(ITEMS.some((item) => item.stockStatus === 'OUT')).toBe(true);
    expect(ITEMS.some((item) => item.status === 'DISCONTINUED')).toBe(true);
    expect(ITEMS.some((item) => item.pendingRequestCount > 0)).toBe(true);
  });

  it('keeps quantities numeric and quantity totals coherent', () => {
    for (const item of ITEMS) {
      expect(Number.isFinite(item.quantity)).toBe(true);
      expect(Number.isFinite(item.reservedQuantity)).toBe(true);
      expect(Number.isFinite(item.availableQuantity)).toBe(true);
      expect(Number.isFinite(item.reorderPoint)).toBe(true);
      expect(item.quantity - item.reservedQuantity).toBe(item.availableQuantity);
      expect(item.pendingRequestCount).toBeGreaterThanOrEqual(0);
    }

    expect(ITEMS.map((item) => item.availableQuantity)).toEqual(
      expect.arrayContaining([0, 1, 999, 1000]),
    );
  });

  it('provides the API model fields used by item references', () => {
    for (const item of ITEMS) {
      expect(Number.isInteger(item.id)).toBe(true);
      expect(Number.isInteger(item.categoryId)).toBe(true);
      expect(item.categoryName.length).toBeGreaterThan(0);
      expect(Number.isInteger(item.warehouseId)).toBe(true);
      expect(item.warehouseName.length).toBeGreaterThan(0);
      expect(item.shelfNo.length).toBeGreaterThan(0);
      expect(Number.isFinite(item.quantity)).toBe(true);
      expect(Number.isFinite(item.reservedQuantity)).toBe(true);
      expect(Number.isFinite(item.unitPrice)).toBe(true);
      expect(Number.isInteger(item.version)).toBe(true);
    }
  });
});
