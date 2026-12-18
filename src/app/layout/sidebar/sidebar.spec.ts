import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { Sidebar } from './sidebar';

@Component({ template: '' })
class RouteTarget {}

describe('Sidebar', () => {
  async function setup() {
    await TestBed.configureTestingModule({
      imports: [Sidebar],
      providers: [
        provideRouter([
          { path: 'dashboard', component: RouteTarget },
          { path: 'items', component: RouteTarget },
          { path: 'items/:id', component: RouteTarget },
        ]),
      ],
    }).compileComponents();
    const fixture = TestBed.createComponent(Sidebar);
    await TestBed.inject(Router).navigateByUrl('/dashboard');
    await fixture.whenStable();
    fixture.detectChanges();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('lists all menu items with only the dashboard active', async () => {
    const { el } = await setup();
    expect(el.querySelectorAll('.item').length).toBe(6);
    expect(el.querySelectorAll('.item.active').length).toBe(1);
    expect(el.querySelector('.item.active')?.textContent).toContain('ダッシュボード');
  });

  it('keeps the item menu active on a child route', async () => {
    const { fixture, el } = await setup();
    await TestBed.inject(Router).navigateByUrl('/items/1');
    fixture.detectChanges();

    expect(el.querySelectorAll('.item.active')).toHaveLength(1);
    expect(el.querySelector('.item.active')?.textContent).toContain('備品一覧');
  });

  it('shows the admin menu with the pending count badge', async () => {
    const { el } = await setup();
    expect(el.textContent).toContain('管理者メニュー');
    expect(el.textContent).toContain('承認・出庫管理');
    expect(el.querySelector('.badge')?.textContent).toBe('4');
  });

  it('adds the closed class when open is false', async () => {
    const { fixture, el } = await setup();
    fixture.componentRef.setInput('open', false);
    await fixture.whenStable();
    expect(el.classList).toContain('closed');
  });
});
