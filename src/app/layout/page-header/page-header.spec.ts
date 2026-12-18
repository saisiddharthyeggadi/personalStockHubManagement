import { TestBed } from '@angular/core/testing';
import { PageHeader } from './page-header';

describe('PageHeader', () => {
  it('renders breadcrumbs and title', async () => {
    await TestBed.configureTestingModule({ imports: [PageHeader] }).compileComponents();
    const fixture = TestBed.createComponent(PageHeader);
    fixture.componentRef.setInput('pageTitle', 'ダッシュボード');
    fixture.componentRef.setInput('breadcrumbs', ['ホーム', '親画面']);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('h1')?.textContent).toBe('ダッシュボード');
    expect(el.querySelector('.breadcrumbs')?.textContent).toContain('ホーム');
    expect(el.querySelector('.breadcrumbs .current')?.textContent).toBe('親画面');
  });
});
