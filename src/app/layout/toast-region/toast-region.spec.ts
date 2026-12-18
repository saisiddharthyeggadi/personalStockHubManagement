import { TestBed } from '@angular/core/testing';
import { ToastService } from '../../core/toast.service';
import { ToastRegion } from './toast-region';

describe('ToastRegion', () => {
  beforeEach(() => {
    document.documentElement.style.setProperty('--color-toast-success-bg', '#047857');
    document.documentElement.style.setProperty('--color-toast-error-bg', '#b91c1c');
    document.documentElement.style.setProperty('--color-warning-bg', '#fef3c7');
  });

  afterEach(() => {
    document.documentElement.style.removeProperty('--color-toast-success-bg');
    document.documentElement.style.removeProperty('--color-toast-error-bg');
    document.documentElement.style.removeProperty('--color-warning-bg');
  });

  it.each([
    ['success', 'rgb(4, 120, 87)'],
    ['error', 'rgb(185, 28, 28)'],
    ['warning', 'rgb(254, 243, 199)'],
  ] as const)('uses the %s toast color', async (kind, expectedBackground) => {
    await TestBed.configureTestingModule({ imports: [ToastRegion] }).compileComponents();
    const fixture = TestBed.createComponent(ToastRegion);
    const service = TestBed.inject(ToastService);

    vi.useFakeTimers();
    try {
      service.show(kind, '確認メッセージ');
      fixture.detectChanges();

      const toast = fixture.nativeElement.querySelector('.toast') as HTMLElement;
      expect(toast.classList).toContain(kind);
      expect(getComputedStyle(toast).backgroundColor).toBe(expectedBackground);
    } finally {
      vi.useRealTimers();
    }
  });

  it('renders a toast and dismisses it when its close button is pressed', async () => {
    await TestBed.configureTestingModule({ imports: [ToastRegion] }).compileComponents();
    const fixture = TestBed.createComponent(ToastRegion);
    const service = TestBed.inject(ToastService);

    vi.useFakeTimers();
    try {
      service.show('warning', '在庫を確認してください', 'W-01');
      fixture.detectChanges();

      const el = fixture.nativeElement as HTMLElement;
      expect(el.querySelector('.toast.warning')?.textContent).toContain('W-01');
      expect(el.querySelector('.toast.warning')?.textContent).toContain('在庫を確認してください');

      (el.querySelector('.toast button') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(el.querySelector('.toast')).toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});
