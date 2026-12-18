import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { ITEMS } from '../data/items.data';
import { ItemList } from './item-list';

describe('ItemList', () => {
  beforeEach(() => {
    document.documentElement.style.setProperty('--color-status-discontinued-bg', '#e5e7eb');
    document.documentElement.style.setProperty('--color-status-discontinued-text', '#4b5563');
  });

  afterEach(() => {
    document.documentElement.style.removeProperty('--color-status-discontinued-bg');
    document.documentElement.style.removeProperty('--color-status-discontinued-text');
  });

  async function setup() {
    await TestBed.configureTestingModule({
      imports: [ItemList],
      providers: [provideRouter(routes)],
    }).compileComponents();
    const fixture = TestBed.createComponent(ItemList);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('displays the static items and enables supported search controls', async () => {
    const { el } = await setup();
    expect(el.querySelector('.results-heading')?.textContent).toContain(
      '全 25 件中 1〜10 件を表示',
    );
    expect(el.querySelectorAll('tbody tr')).toHaveLength(10);
    expect(el.querySelector('tbody')?.textContent).toContain('コピー用紙 A4');
    expect(el.querySelector('tbody')?.textContent).toContain('在庫切れ');
    expect(el.querySelector('tbody')?.textContent).toContain('申請中');
    expect(el.querySelector('.page-size select')?.textContent).toContain('10件');
    expect(el.querySelector<HTMLSelectElement>('.page-size select')?.disabled).toBe(false);
    expect(el.querySelector('app-item-table')).not.toBeNull();
    expect(el.querySelector('app-status-badge')).not.toBeNull();
    expect(el.querySelector('app-pagination')).not.toBeNull();
    expect(el.querySelector<HTMLInputElement>('input[aria-label="キーワード"]')?.disabled).toBe(false);
    expect(el.querySelector<HTMLButtonElement>('app-page-header button')?.disabled).toBe(true);
  });

  it('keeps only the explicitly future registration control disabled', async () => {
    const { el } = await setup();
    const controls = el.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLButtonElement>(
      '.filters input, .filters select, .filters button, app-page-header button',
    );

    expect(controls.length).toBeGreaterThan(0);
    expect(
      [...controls].filter((control) => control.disabled).map((control) => control.textContent?.trim()),
    ).toEqual(['＋ 新規登録']);
  });

  it('lays out the filter controls in aligned flex rows', async () => {
    const { el } = await setup();
    const row = el.querySelector<HTMLElement>('.filter-row');
    const actions = el.querySelector<HTMLElement>('.filter-actions');
    const statuses = el.querySelector<HTMLElement>('.status-filters');

    expect(row && getComputedStyle(row).display).toBe('flex');
    expect(actions && getComputedStyle(actions).display).toBe('flex');
    expect(statuses && getComputedStyle(statuses).display).toBe('flex');
  });

  it('updates the displayed range and rows on the last page', async () => {
    const { fixture, el } = await setup();
    fixture.componentRef.setInput(
      'items',
      Array.from({ length: 25 }, (_, index) => ({
        ...ITEMS[0],
        itemCode: `ITEM-${index + 1}`,
      })),
    );
    await fixture.whenStable();
    expect(el.querySelector('.results-heading')?.textContent).toContain(
      '全 25 件中 1〜10 件を表示',
    );
    (el.querySelector('button[aria-label="最後のページ"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelector('.results-heading')?.textContent).toContain(
      '全 25 件中 21〜25 件を表示',
    );
    expect(el.querySelectorAll('tbody tr')).toHaveLength(5);
    expect(el.querySelector('tbody')?.textContent).toContain('ITEM-25');
    expect(el.querySelector<HTMLButtonElement>('button[aria-label="次のページ"]')?.disabled).toBe(
      true,
    );
  });

  it('updates the current slice and count when a middle page is selected', async () => {
    const { fixture, el } = await setup();
    const items = Array.from({ length: 25 }, (_, index) => ({
      ...ITEMS[0],
      id: index + 1,
      itemCode: `ITEM-${index + 1}`,
    }));
    fixture.componentRef.setInput('items', items);
    await fixture.whenStable();

    el.querySelectorAll<HTMLButtonElement>('.pagination button:not([aria-label])')[1].click();
    await fixture.whenStable();

    expect(el.querySelector('.results-heading')?.textContent).toContain(
      '全 25 件中 11〜20 件を表示',
    );
    expect(el.querySelectorAll('tbody tr')).toHaveLength(10);
    expect(el.querySelector('tbody')?.textContent).toContain('ITEM-11');
    expect(el.querySelector('tbody')?.textContent).toContain('ITEM-20');
    expect(el.querySelector('tbody')?.textContent).not.toContain('ITEM-10');
  });

  it('shows an empty state and zero range when there are no items', async () => {
    const { fixture, el } = await setup();
    fixture.componentRef.setInput('items', []);
    await fixture.whenStable();
    expect(el.querySelector('.results-heading')?.textContent).toContain('全 0 件中 0〜0 件を表示');
    expect(el.querySelector('tbody')?.textContent).toContain('該当する備品はありません');
    expect(el.querySelector('.pagination')).toBeNull();
  });

  it('shows discontinued status instead of stock status in the consuming row', async () => {
    const { fixture, el } = await setup();
    fixture.componentRef.setInput('items', [{ ...ITEMS[0], status: 'DISCONTINUED' }]);
    await fixture.whenStable();

    const row = el.querySelector('tbody tr');
    const discontinuedBadge = row?.querySelector<HTMLElement>('.discontinued');
    const firstCell = row?.querySelector<HTMLElement>('td');
    if (!row || !discontinuedBadge || !firstCell) {
      throw new Error('Expected a rendered discontinued item row');
    }

    expect(row?.classList).toContain('discontinued-row');
    expect(discontinuedBadge?.textContent?.trim()).toBe('取扱停止');
    expect(getComputedStyle(discontinuedBadge).color).toBe('rgb(75, 85, 99)');
    expect(getComputedStyle(firstCell).backgroundColor).toBe('rgb(229, 231, 235)');
    expect(row?.querySelector('app-status-badge')).not.toBeNull();
  });

  it('limits page numbers to five and clamps the range when the data shrinks', async () => {
    const { fixture, el } = await setup();
    const items = Array.from({ length: 63 }, (_, index) => ({
      ...ITEMS[0],
      itemCode: `ITEM-${index + 1}`,
    }));
    fixture.componentRef.setInput('items', items);
    await fixture.whenStable();
    expect(el.querySelectorAll('.pagination button:not([aria-label])')).toHaveLength(5);
    (el.querySelector('button[aria-label="最後のページ"]') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelector('.results-heading')?.textContent).toContain(
      '全 63 件中 61〜63 件を表示',
    );
    fixture.componentRef.setInput('items', items.slice(0, 12));
    await fixture.whenStable();
    expect(el.querySelector('.results-heading')?.textContent).toContain(
      '全 12 件中 11〜12 件を表示',
    );
    expect(el.querySelectorAll('tbody tr')).toHaveLength(2);
  });

  it('displays the selected item code when the child emits a request event', async () => {
    const { fixture, el } = await setup();
    const requestButton = el.querySelector<HTMLButtonElement>(
      'tbody tr:first-child .request',
    );

    if (!requestButton) {
      throw new Error('Expected the first item request action');
    }

    requestButton.click();
    fixture.detectChanges();

    expect(el.querySelector('[role="status"]')?.textContent).toContain(
      `申請対象: ${ITEMS[0].itemCode}`,
    );
  });
});
