import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, withComponentInputBinding } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';
import { ItemDetail } from './items/item-detail/item-detail';
import { Layout } from './layout/layout/layout';
import { RequestNew } from './requests/request-new/request-new';

describe('App', () => {
  it('redirects the root route to the dashboard', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/');
    fixture.detectChanges();
    await fixture.whenStable();

    expect(TestBed.inject(Router).url).toBe('/dashboard');
    expect((fixture.nativeElement as HTMLElement).querySelector('app-dashboard')).not.toBeNull();
    expect(document.title).toBe('ダッシュボード | StockHub');
  });

  it('lazy loads the item list and marks its sidebar route active', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/items');
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-item-list')).not.toBeNull();
    expect(element.querySelector('.item.active')?.textContent).toContain('備品一覧');
    expect(element.querySelector('app-page-header h1')?.textContent).toContain('備品一覧');
    expect(document.title).toBe('備品一覧 | StockHub');
  });

  it('shows 404 within the common layout for unknown URLs and item IDs', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    for (const url of ['/not-found', '/unknown-route', '/items/999']) {
      await router.navigateByUrl(url);
      fixture.detectChanges();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(router.url).toBe('/not-found');
      expect(fixture.nativeElement.querySelector('app-layout app-error-page')?.textContent)
        .toContain('404 Not Found');
      expect(document.title).toBe('ページが見つかりません | StockHub');
      expect(router.routerState.snapshot.root.firstChild?.firstChild?.data['title'])
        .toBe('ページが見つかりません');
    }
  });

  it('keeps login and 403 outside the common layout', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    for (const url of ['/login', '/forbidden']) {
      await router.navigateByUrl(url);
      fixture.detectChanges();
      await fixture.whenStable();

      const element = fixture.nativeElement as HTMLElement;
      expect(element.querySelector('app-layout')).toBeNull();
      expect(element.textContent).toContain(url === '/login' ? 'ログイン' : '403 Forbidden');
    }
  });

  it('renders the detail route header and display-only actions, and returns to the list', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/items/1');
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-page-header h1')?.textContent).toBe('備品詳細');
    expect(element.querySelector('app-page-header .breadcrumbs')?.textContent)
      .toContain('ホーム');
    expect(element.querySelector('app-page-header .current')?.textContent).toBe('備品詳細');
    expect(document.title).toBe('備品詳細 | StockHub');

    const buttons = Array.from(element.querySelectorAll<HTMLButtonElement>('app-item-detail .actions button'));
    expect(buttons.map((button) => button.textContent?.trim()))
      .toEqual(['出庫申請', '入庫', '編集', '削除', '一覧へ戻る']);
    for (const button of buttons.slice(0, 4)) {
      button.click();
      await fixture.whenStable();
      expect(router.url).toBe('/items/1');
    }
    buttons[4].click();
    await fixture.whenStable();
    expect(router.url).toBe('/items');
  });

  it('renders the request route header and bound itemId', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes, withComponentInputBinding())],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/requests/new?itemId=5');
    fixture.detectChanges();
    await fixture.whenStable();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('app-page-header h1')?.textContent).toBe('新規出庫申請');
    expect(element.querySelector('app-page-header .current')?.textContent).toBe('新規申請');
    expect(element.querySelector('app-request-new')?.textContent).toContain('itemId: 5');
    expect(document.title).toBe('新規出庫申請 | StockHub');
  });

  it('uses the active route data for detail and request headers', async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([{
        path: '',
        component: Layout,
        children: [
          {
            path: 'detail/:id',
            component: ItemDetail,
            data: { title: '詳細テスト', breadcrumbs: ['ホーム', '詳細テスト'] },
          },
          {
            path: 'request',
            component: RequestNew,
            data: { title: '申請テスト', breadcrumbs: ['ホーム', '申請テスト'] },
          },
        ],
      }], withComponentInputBinding())],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    const router = TestBed.inject(Router);

    for (const [url, title] of [['/detail/1', '詳細テスト'], ['/request', '申請テスト']]) {
      await router.navigateByUrl(url);
      fixture.detectChanges();
      await fixture.whenStable();

      const element = fixture.nativeElement as HTMLElement;
      expect(element.querySelector('app-page-header h1')?.textContent).toBe(title);
      expect(element.querySelector('app-page-header .current')?.textContent).toBe(title);
    }
  });
});
