import { HttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { appConfig } from '../../app.config';
import { ToastService } from '../../core/toast.service';
import { Layout } from './layout';

describe('Layout', () => {
  it('toggles the sidebar when the header menu button is clicked', async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Layout);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const sidebar = el.querySelector('app-sidebar') as HTMLElement;
    const toggle = el.querySelector('button[aria-label="メニューを開閉"]') as HTMLButtonElement;

    expect(sidebar.classList).not.toContain('closed');
    toggle.click();
    await fixture.whenStable();
    expect(sidebar.classList).toContain('closed');
    toggle.click();
    await fixture.whenStable();
    expect(sidebar.classList).not.toContain('closed');
  });

  it('renders a route outlet and links available routes in the sidebar', async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Layout);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('main router-outlet')).not.toBeNull();
    expect(el.querySelector('a[href="/dashboard"]')).not.toBeNull();
    expect(el.querySelector('a[href="/items"]')).not.toBeNull();
  });

  it('shows loading until concurrent requests finish, fail or are cancelled', async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
      providers: [...appConfig.providers, provideRouter([]), provideHttpClientTesting()],
    }).compileComponents();
    const fixture = TestBed.createComponent(Layout);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const http = TestBed.inject(HttpClient);
    const requests = TestBed.inject(HttpTestingController);

    expect(el.querySelector('[role="progressbar"]')).toBeNull();
    http.get('/not-subscribed');
    fixture.detectChanges();
    expect(el.querySelector('[role="progressbar"]')).toBeNull();
    http.get('/first').subscribe();
    http.get('/second').subscribe({ error: () => undefined });
    const cancelled = http.get('/cancelled').subscribe();
    const first = requests.expectOne('/first');
    const second = requests.expectOne('/second');
    const third = requests.expectOne('/cancelled');
    fixture.detectChanges();
    expect(el.querySelector('[role="progressbar"]')).not.toBeNull();

    first.flush({});
    cancelled.unsubscribe();
    expect(third.cancelled).toBe(true);
    fixture.detectChanges();
    expect(el.querySelector('[role="progressbar"]')).not.toBeNull();

    second.flush('error', { status: 500, statusText: 'Server Error' });
    fixture.detectChanges();
    expect(el.querySelector('[role="progressbar"]')).toBeNull();
    requests.verify();
  });

  it('renders stacked toasts, dismisses them and expires them after four seconds', async () => {
    await TestBed.configureTestingModule({
      imports: [Layout],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(Layout);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const toasts = TestBed.inject(ToastService);

    vi.useFakeTimers();
    try {
      toasts.show('success', '保存しました', 'I-001');
      toasts.show('error', '保存に失敗しました');
      fixture.detectChanges();
      expect(el.querySelectorAll('.toast')).toHaveLength(2);
      expect(el.querySelector('.toast.success')?.textContent).toContain('I-001');
      (el.querySelector('.toast.success button') as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(el.querySelectorAll('.toast')).toHaveLength(1);
      vi.advanceTimersByTime(3999);
      fixture.detectChanges();
      expect(el.querySelector('.toast.error')).not.toBeNull();
      vi.advanceTimersByTime(1);
      fixture.detectChanges();
      expect(el.querySelectorAll('.toast')).toHaveLength(0);
    } finally {
      vi.useRealTimers();
    }
  });
});
