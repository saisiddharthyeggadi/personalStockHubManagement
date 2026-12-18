import { TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  async function setup() {
    await TestBed.configureTestingModule({ imports: [Header] }).compileComponents();
    const fixture = TestBed.createComponent(Header);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('shows the fixed notification count and user info', async () => {
    const { el } = await setup();
    expect(el.querySelector('.bell-badge')?.textContent).toContain('3');
    expect(el.querySelector('.user-name')?.textContent).toContain('サイ');
    expect(el.querySelector('.role')?.textContent).toContain('管理者');
  });

  it('shows the StockHub name and inventory management subtitle', async () => {
    const { el } = await setup();
    expect(el.querySelector('.logo')?.textContent).toContain('StockHub');
    expect(el.querySelector('.subtitle')?.textContent).toContain('倉庫備品管理システム');
  });

  it('renders the avatar initial from its computed value', async () => {
    const { el } = await setup();

    expect(el.querySelector('.avatar')?.textContent?.trim()).toBe('サ');
  });

  it('opens the user menu and closes it on outside click', async () => {
    const { fixture, el } = await setup();
    const button = el.querySelector('.user-button') as HTMLButtonElement;

    expect(el.querySelector('.user-menu')).toBeNull();
    button.click();
    await fixture.whenStable();
    expect(el.querySelector('.user-menu')).not.toBeNull();

    document.body.click();
    await fixture.whenStable();
    expect(el.querySelector('.user-menu')).toBeNull();
  });

  it('closes the user menu on Escape', async () => {
    const { fixture, el } = await setup();
    (el.querySelector('.user-button') as HTMLButtonElement).click();
    await fixture.whenStable();
    expect(el.querySelector('.user-menu')).not.toBeNull();

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await fixture.whenStable();
    expect(el.querySelector('.user-menu')).toBeNull();
  });
});
