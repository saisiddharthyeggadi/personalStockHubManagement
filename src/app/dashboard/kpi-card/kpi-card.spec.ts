import { TestBed } from '@angular/core/testing';
import { KpiCard } from './kpi-card';

describe('KpiCard', () => {
  it('renders label, value and unit from inputs and applies the tone class', async () => {
    await TestBed.configureTestingModule({ imports: [KpiCard] }).compileComponents();
    const fixture = TestBed.createComponent(KpiCard);
    fixture.componentRef.setInput('label', '承認待ち');
    fixture.componentRef.setInput('value', 4);
    fixture.componentRef.setInput('unit', '件');
    fixture.componentRef.setInput('tone', 'info');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('.label')?.textContent).toBe('承認待ち');
    expect(el.querySelector('.value')?.textContent).toBe('4');
    expect(el.querySelector('.unit')?.textContent).toBe('件');
    expect(el.classList).toContain('info');
  });

  it('renders the optional badge when provided', async () => {
    await TestBed.configureTestingModule({ imports: [KpiCard] }).compileComponents();
    const fixture = TestBed.createComponent(KpiCard);
    fixture.componentRef.setInput('label', '承認待ち');
    fixture.componentRef.setInput('value', 4);
    fixture.componentRef.setInput('badge', '管理者');
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('.badge')?.textContent).toBe('管理者');
  });
});
