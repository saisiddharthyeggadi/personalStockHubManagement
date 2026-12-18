import { TestBed } from '@angular/core/testing';
import { StatusBadgeKind, StatusBadgeValue } from '../../core/models/item.model';
import { StatusBadge } from './status-badge';

describe('StatusBadge', () => {
  beforeEach(() => {
    document.documentElement.style.setProperty('--color-status-in-stock-text', '#166534');
    document.documentElement.style.setProperty('--color-status-in-stock-bg', '#dcfce7');
    document.documentElement.style.setProperty('--color-status-low-text', '#92400e');
    document.documentElement.style.setProperty('--color-status-low-bg', '#fef3c7');
    document.documentElement.style.setProperty('--color-status-out-text', '#991b1b');
    document.documentElement.style.setProperty('--color-status-out-bg', '#fee2e2');
    document.documentElement.style.setProperty('--color-status-discontinued-text', '#4b5563');
    document.documentElement.style.setProperty('--color-status-discontinued-bg', '#e5e7eb');
  });

  afterEach(() => {
    document.documentElement.style.removeProperty('--color-status-in-stock-text');
    document.documentElement.style.removeProperty('--color-status-in-stock-bg');
    document.documentElement.style.removeProperty('--color-status-low-text');
    document.documentElement.style.removeProperty('--color-status-low-bg');
    document.documentElement.style.removeProperty('--color-status-out-text');
    document.documentElement.style.removeProperty('--color-status-out-bg');
    document.documentElement.style.removeProperty('--color-status-discontinued-text');
    document.documentElement.style.removeProperty('--color-status-discontinued-bg');
  });

  async function setup(kind: StatusBadgeKind, status: StatusBadgeValue | string) {
    await TestBed.configureTestingModule({ imports: [StatusBadge] }).compileComponents();
    const fixture = TestBed.createComponent(StatusBadge);
    fixture.componentRef.setInput('kind', kind);
    fixture.componentRef.setInput('status', status);
    await fixture.whenStable();
    return { fixture, badge: fixture.nativeElement.querySelector('.badge') as HTMLElement };
  }

  it.each([
    ['IN_STOCK', '適正', 'adequate', 'rgb(22, 101, 52)', 'rgb(220, 252, 231)'],
    ['LOW', '在庫少', 'low', 'rgb(146, 64, 14)', 'rgb(254, 243, 199)'],
    ['OUT', '在庫切れ', 'out', 'rgb(153, 27, 27)', 'rgb(254, 226, 226)'],
  ])(
    'renders the %s label with its matching color class and palette',
    async (status, label, tone, expectedText, expectedBackground) => {
      const { badge } = await setup('stock', status);
      expect(badge.textContent?.trim()).toBe(label);
      expect(badge.classList).toContain(tone);
      expect(getComputedStyle(badge).color).toBe(expectedText);
      expect(getComputedStyle(badge).backgroundColor).toBe(expectedBackground);
    },
  );

  it('shows an explicit unknown stock status without using a stock color', async () => {
    const { badge } = await setup('stock', 'UNKNOWN_STATUS');
    expect(badge.textContent?.trim()).toBe('不明（UNKNOWN_STATUS）');
    expect(badge.classList).toContain('unknown');
    expect(badge.classList).not.toContain('adequate');
  });

  it.each(['IN_STOCK', 'LOW', 'OUT'])(
    'prioritizes discontinued over %s',
    async (status) => {
      const { fixture, badge } = await setup('stock', status);
      fixture.componentRef.setInput('discontinued', true);
      await fixture.whenStable();
      expect(badge.textContent?.trim()).toBe('取扱停止');
      expect(badge.classList).toContain('discontinued');
      expect(getComputedStyle(badge).color).toBe('rgb(75, 85, 99)');
      expect(getComputedStyle(badge).backgroundColor).toBe('rgb(229, 231, 235)');
    },
  );

  it.each([
    ['request', 'PENDING', '承認待ち'],
    ['movement', 'INBOUND', '入庫'],
  ] as const)('renders %s labels', async (kind, status, label) => {
    const { badge } = await setup(kind, status);
    expect(badge.textContent?.trim()).toBe(label);
  });

  it.each([
    ['PENDING', '承認待ち'],
    ['APPROVED', '出庫待ち'],
    ['ISSUED', '出庫済'],
    ['REJECTED', '却下'],
    ['CANCELLED', '取消'],
  ] as const)('renders request status %s as %s', async (status, label) => {
    const { badge } = await setup('request', status);
    expect(badge.textContent?.trim()).toBe(label);
  });

  it.each([
    ['INBOUND', '入庫'],
    ['OUTBOUND', '出庫'],
  ] as const)('renders movement type %s as %s', async (status, label) => {
    const { badge } = await setup('movement', status);
    expect(badge.textContent?.trim()).toBe(label);
  });
});
