import { TestBed } from '@angular/core/testing';
import { LoadingService } from '../../core/loading.service';
import { LoadingBar } from './loading-bar';

describe('LoadingBar', () => {
  it('shows the progressbar only while loading is active', async () => {
    await TestBed.configureTestingModule({ imports: [LoadingBar] }).compileComponents();
    const fixture = TestBed.createComponent(LoadingBar);
    await fixture.whenStable();
    const loading = TestBed.inject(LoadingService);
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('[role="progressbar"]')).toBeNull();

    loading.start();
    fixture.detectChanges();
    expect(el.querySelector('[role="progressbar"]')?.getAttribute('aria-label')).toBe('通信中');

    loading.finish();
    fixture.detectChanges();
    expect(el.querySelector('[role="progressbar"]')).toBeNull();
  });
});
