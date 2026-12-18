import { TestBed } from '@angular/core/testing';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  it('renders 5 KPI cards, 2 chart placeholders and 5 activity rows', async () => {
    await TestBed.configureTestingModule({ imports: [Dashboard] }).compileComponents();
    const fixture = TestBed.createComponent(Dashboard);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelectorAll('app-kpi-card').length).toBe(5);
    expect(el.querySelectorAll('.chart-placeholder').length).toBe(2);
    expect(el.querySelectorAll('tbody tr').length).toBe(5);
    expect(el.querySelector('h2')?.textContent).toContain('カテゴリ別 在庫状況');
  });

  it('shows the active-items label and administrator badge on pending approvals', async () => {
    await TestBed.configureTestingModule({ imports: [Dashboard] }).compileComponents();
    const fixture = TestBed.createComponent(Dashboard);
    await fixture.whenStable();
    const cards = fixture.nativeElement.querySelectorAll('app-kpi-card') as NodeListOf<HTMLElement>;

    expect(cards[0].querySelector('.label')?.textContent).toBe('登録品目数（取扱中）');
    expect(cards[0].querySelector('.badge')).toBeNull();
    expect(cards[3].querySelector('.badge')?.textContent).toBe('管理者');
  });

  it('renders activity quantities from numeric values and separate units', async () => {
    await TestBed.configureTestingModule({ imports: [Dashboard] }).compileComponents();
    const fixture = TestBed.createComponent(Dashboard);
    await fixture.whenStable();
    const quantities = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('tbody .num'),
    ).map((cell) => cell.textContent?.trim());

    expect(quantities).toEqual(['50 枚', '10 箱', '20 本', '20 本', '1 台']);
  });
});
