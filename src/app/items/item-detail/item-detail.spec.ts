import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { routes } from '../../app.routes';
import { ItemDetail } from './item-detail';

describe('ItemDetail', () => {
  it('shows the static item matching the input route ID', async () => {
    await TestBed.configureTestingModule({
      imports: [ItemDetail],
      providers: [provideRouter(routes)],
    }).compileComponents();
    const fixture = TestBed.createComponent(ItemDetail);
    fixture.componentRef.setInput('id', '1');
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.textContent).toContain('コピー用紙 A4');
    expect(el.textContent).toContain('引当数');
    expect(el.textContent).toContain('¥2,980');
  });

  it('navigates to the not-found page for an unknown ID', async () => {
    await TestBed.configureTestingModule({
      imports: [ItemDetail],
      providers: [provideRouter(routes)],
    }).compileComponents();
    const fixture = TestBed.createComponent(ItemDetail);
    fixture.componentRef.setInput('id', '999');
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/not-found');
  });

  it.each(['', 'abc', '1.5', '0', '-1'])(
    'navigates to the not-found page for invalid route ID "%s"',
    async (id) => {
      await TestBed.configureTestingModule({
        imports: [ItemDetail],
        providers: [provideRouter(routes)],
      }).compileComponents();
      const fixture = TestBed.createComponent(ItemDetail);
      fixture.componentRef.setInput('id', id);
      await fixture.whenStable();

      expect(TestBed.inject(Router).url).toBe('/not-found');
    },
  );
});
