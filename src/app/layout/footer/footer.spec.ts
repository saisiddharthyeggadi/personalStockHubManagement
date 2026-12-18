import { TestBed } from '@angular/core/testing';
import { environment } from '../../../environments/environment';
import { Footer } from './footer';

describe('Footer', () => {
  it('shows the version from environment', async () => {
    await TestBed.configureTestingModule({ imports: [Footer] }).compileComponents();
    const fixture = TestBed.createComponent(Footer);
    await fixture.whenStable();
    expect((fixture.nativeElement as HTMLElement).textContent).toContain(
      `ver ${environment.appVersion}`,
    );
  });
});
