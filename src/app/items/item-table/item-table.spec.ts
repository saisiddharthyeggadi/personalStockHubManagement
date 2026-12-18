import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Item } from '../../core/models/item.model';
import { ITEMS } from '../data/items.data';
import { ItemTable } from './item-table';

describe('ItemTable', () => {
  beforeEach(() => {
    document.documentElement.style.setProperty('--color-danger', '#dc2626');
    document.documentElement.style.setProperty('--color-status-discontinued-bg', '#e5e7eb');
    document.documentElement.style.setProperty('--color-status-discontinued-text', '#4b5563');
  });

  afterEach(() => {
    document.documentElement.style.removeProperty('--color-danger');
    document.documentElement.style.removeProperty('--color-status-discontinued-bg');
    document.documentElement.style.removeProperty('--color-status-discontinued-text');
  });

  async function setup(items: Item[]) {
    await TestBed.configureTestingModule({
      imports: [ItemTable],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(ItemTable);
    fixture.componentRef.setInput('items', items);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('renders the reference columns and a display-only item code link', async () => {
    const { el } = await setup([ITEMS[0]]);
    const headings = [...el.querySelectorAll('thead th')].map((heading) =>
      heading.textContent?.replace(/[▲↕]/g, '').trim(),
    );
    const link = el.querySelector<HTMLAnchorElement>('.item-code');

    expect(headings).toEqual([
      '品目コード',
      '品名',
      'カテゴリ',
      '保管場所（倉庫 / 棚番）',
      '在庫数',
      '有効在庫',
      '発注点',
      '在庫状態',
      '操作',
    ]);
    expect(el.querySelector('thead button')).toBeNull();
    expect(el.querySelectorAll('tbody td')[4].textContent?.trim()).toBe('48');
    expect(el.querySelectorAll('tbody td')[5].textContent?.trim()).toBe('38 箱');
    expect(el.querySelectorAll('tbody td')[6].textContent?.trim()).toBe('20');
    expect(link?.textContent?.trim()).toBe(ITEMS[0].itemCode);
    expect(link?.getAttribute('href')).toBe('/items/1');
  });

  it('renders the empty state when there are no rows', async () => {
    const { el } = await setup([]);
    expect(el.querySelectorAll('tbody tr')).toHaveLength(1);
    expect(el.querySelector('tbody')?.textContent).toContain('該当する備品はありません');
    expect(el.querySelector('tbody tr td')?.getAttribute('colspan')).toBe('9');
  });

  it('reuses the row when the same stable item ID receives updated display data', async () => {
    const { fixture, el } = await setup([ITEMS[0]]);
    const originalRow = el.querySelector('tbody tr');
    const updatedItem = { ...ITEMS[0], itemCode: 'ITM-UPDATED' };
    fixture.componentRef.setInput('items', [updatedItem]);
    fixture.detectChanges();

    const updatedRow = el.querySelector('tbody tr');
    expect(updatedRow).toBe(originalRow);
    expect(updatedRow?.textContent).toContain('ITM-UPDATED');
  });

  it('formats available quantity and colors it from the supplied stock status', async () => {
    const adequateZero = { ...ITEMS[0], availableQuantity: 0, stockStatus: 'IN_STOCK' as const };
    const lowPositive = { ...ITEMS[1], availableQuantity: 1200, stockStatus: 'LOW' as const };
    const outQuantity = { ...ITEMS[2], availableQuantity: 999, stockStatus: 'OUT' as const };
    const { el } = await setup([adequateZero, lowPositive, outQuantity]);
    const adequateCell = el.querySelectorAll<HTMLElement>('tbody tr')[0].querySelectorAll('td')[5];
    const lowCell = el.querySelectorAll<HTMLElement>('tbody tr')[1].querySelectorAll('td')[5];
    const outCell = el.querySelectorAll<HTMLElement>('tbody tr')[2].querySelectorAll('td')[5];

    expect(adequateCell.textContent?.trim()).toBe('0 箱');
    expect(adequateCell.classList.contains('low-quantity')).toBe(false);
    expect(getComputedStyle(adequateCell).color).not.toBe('rgb(220, 38, 38)');
    expect(lowCell.textContent?.trim()).toBe('1,200 箱');
    expect(lowCell.classList.contains('low-quantity')).toBe(true);
    expect(getComputedStyle(lowCell).color).toBe('rgb(220, 38, 38)');
    expect(outCell.textContent?.trim()).toBe('999 本');
    expect(getComputedStyle(outCell).color).toBe('rgb(220, 38, 38)');
    expect(getComputedStyle(lowCell).textAlign).toBe('right');
  });

  it('shows discontinued status precedence and greys the row', async () => {
    const item = { ...ITEMS[0], status: 'DISCONTINUED' as const };
    const { el } = await setup([item]);
    const row = el.querySelector<HTMLElement>('tbody tr');
    const cells = row?.querySelectorAll<HTMLElement>('td');

    if (!row || !cells) {
      throw new Error('Expected the discontinued item row');
    }

    const discontinuedBadge = cells[7].querySelector<HTMLElement>('.discontinued');
    if (!discontinuedBadge) {
      throw new Error('Expected the discontinued status badge');
    }

    expect(row.classList).toContain('discontinued-row');
    expect(cells[7].textContent).toContain('取扱停止');
    expect(cells[7].textContent).not.toContain('適正');
    expect(cells[7].querySelector('app-status-badge')).not.toBeNull();
    expect(getComputedStyle(cells[0]).backgroundColor).toBe('rgb(229, 231, 235)');
    expect(getComputedStyle(discontinuedBadge).color).toBe('rgb(75, 85, 99)');
  });

  it.each([
    [0, false],
    [1, true],
    [2, true],
  ])(
    'shows the pending marker for request count %i only when count is at least one',
    async (count, visible) => {
      const { el } = await setup([{ ...ITEMS[0], pendingRequestCount: count }]);
      expect(el.querySelector('.pending') !== null).toBe(visible);
    },
  );

  it.each([
    ['ACTIVE', 0, true],
    ['ACTIVE', 1, false],
    ['DISCONTINUED', 0, true],
    ['DISCONTINUED', 1, true],
  ] as const)(
    'disables requests unless status is ACTIVE and available quantity is at least 1 (%s, %i)',
    async (status, availableQuantity, disabled) => {
      const { el } = await setup([{ ...ITEMS[0], status, availableQuantity }]);
      const requestButton = el.querySelector<HTMLButtonElement>('.request');
      expect(requestButton?.disabled).toBe(disabled);
      expect(requestButton?.title).toBe(disabled ? '申請できません' : '申請');
    },
  );

  it('emits the exact selected item when an eligible request action is clicked', async () => {
    const selectedItem = { ...ITEMS[0], availableQuantity: 1 };
    const { fixture, el } = await setup([ITEMS[1], selectedItem]);
    const emitted: Item[] = [];
    fixture.componentInstance.requestItem.subscribe((item) => emitted.push(item));

    el.querySelectorAll<HTMLButtonElement>('.request')[1].click();

    expect(emitted).toHaveLength(1);
    expect(emitted[0]).toBe(selectedItem);
  });
});
