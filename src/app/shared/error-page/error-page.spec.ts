import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ErrorPage } from './error-page';

describe('ErrorPage', () => {
  it('shows 404 by default', async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorPage],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(ErrorPage);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('404 Not Found');
  });

  it('shows 403 when supplied', async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorPage],
      providers: [provideRouter([])],
    }).compileComponents();
    const fixture = TestBed.createComponent(ErrorPage);
    fixture.componentRef.setInput('code', '403');
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('403 Forbidden');
  });
});
