import { By } from '@angular/platform-browser';
import { TestBed } from '@angular/core/testing';
import { Pagination } from './pagination';

describe('Pagination', () => {
  async function setup(currentPage: number, totalPages: number) {
    await TestBed.configureTestingModule({ imports: [Pagination] }).compileComponents();
    const fixture = TestBed.createComponent(Pagination);
    fixture.componentRef.setInput('currentPage', currentPage);
    fixture.componentRef.setInput('totalPages', totalPages);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  function pageNumbers(el: HTMLElement): string[] {
    return Array.from(el.querySelectorAll('button:not([aria-label])')).map((button) =>
      button.textContent?.trim(),
    ).filter((page): page is string => page !== undefined);
  }

  it('shows the first-page state and emits a valid next page', async () => {
    const { fixture, el } = await setup(1, 10);
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe((page) => emitted.push(page));

    expect(pageNumbers(el)).toEqual(['1', '2', '3', '4', '5']);
    expect(el.querySelector<HTMLButtonElement>('[aria-label="最初のページ"]')?.disabled).toBe(true);
    expect(el.querySelector<HTMLButtonElement>('[aria-label="前のページ"]')?.disabled).toBe(true);
    expect(el.querySelector<HTMLButtonElement>('[aria-label="次のページ"]')?.disabled).toBe(false);

    el.querySelector<HTMLButtonElement>('[aria-label="次のページ"]')?.click();
    expect(emitted).toEqual([2]);
  });

  it('centers the page range around a middle page and emits the selected page', async () => {
    const { fixture, el } = await setup(5, 10);
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe((page) => emitted.push(page));

    expect(pageNumbers(el)).toEqual(['3', '4', '5', '6', '7']);
    expect(el.querySelector<HTMLButtonElement>('[aria-label="前のページ"]')?.disabled).toBe(false);
    el.querySelectorAll<HTMLButtonElement>('button:not([aria-label])')[3].click();
    expect(emitted).toEqual([6]);
  });

  it('shows the final-page range and disables forward boundary controls', async () => {
    const { fixture, el } = await setup(10, 10);
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe((page) => emitted.push(page));

    expect(pageNumbers(el)).toEqual(['6', '7', '8', '9', '10']);
    expect(el.querySelector<HTMLButtonElement>('[aria-label="次のページ"]')?.disabled).toBe(true);
    expect(el.querySelector<HTMLButtonElement>('[aria-label="最後のページ"]')?.disabled).toBe(true);
    fixture.debugElement
      .query(By.css('[aria-label="次のページ"]'))
      .triggerEventHandler('click', null);
    expect(emitted).toEqual([]);
  });

  it('caps the number of pages at five and emits nothing for a backward boundary request', async () => {
    const { fixture, el } = await setup(1, 30);
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe((page) => emitted.push(page));

    expect(pageNumbers(el)).toHaveLength(5);
    fixture.debugElement
      .query(By.css('[aria-label="前のページ"]'))
      .triggerEventHandler('click', null);
    expect(emitted).toEqual([]);
  });

  it('does not render controls when the page inputs do not describe a valid range', async () => {
    const { fixture, el } = await setup(1, 0);
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe((page) => emitted.push(page));

    expect(el.querySelector('.pagination')).toBeNull();
    expect(emitted).toEqual([]);
  });
});
