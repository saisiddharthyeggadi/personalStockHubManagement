import { Routes } from '@angular/router';
import { Layout } from './layout/layout/layout';
import { Dashboard } from './dashboard/dashboard/dashboard';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      {
        path: 'dashboard',
        component: Dashboard,
        title: 'ダッシュボード | StockHub',
        data: {
          title: 'ダッシュボード',
          breadcrumbs: ['ホーム'],
        },
      },
      {
        path: 'items',
        loadChildren: () => import('./items/items.routes').then((module) => module.ITEMS_ROUTES),
      },
      {
        path: 'requests',
        loadChildren: () =>
          import('./requests/requests.routes').then((module) => module.REQUESTS_ROUTES),
      },
      {
        path: 'approvals',
        loadComponent: () =>
          import('./shared/empty-page/empty-page').then((module) => module.EmptyPage),
        title: '承認・出庫管理 | StockHub',
        data: { title: '承認・出庫管理', breadcrumbs: ['ホーム', '承認・出庫管理'], menuKey: 'approvals' },
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./shared/empty-page/empty-page').then((module) => module.EmptyPage),
        title: '通知 | StockHub',
        data: { title: '通知', breadcrumbs: ['ホーム', '通知'], menuKey: 'notifications' },
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./shared/empty-page/empty-page').then((module) => module.EmptyPage),
        title: 'プロフィール | StockHub',
        data: { title: 'プロフィール', breadcrumbs: ['ホーム', 'プロフィール'], menuKey: 'profile' },
      },
      {
        path: 'admin',
        loadChildren: () => import('./admin/admin.routes').then((module) => module.ADMIN_ROUTES),
      },
      {
        path: 'not-found',
        loadComponent: () =>
          import('./shared/error-page/error-page').then((module) => module.ErrorPage),
        title: 'ページが見つかりません | StockHub',
        data: {
          title: 'ページが見つかりません',
          breadcrumbs: ['ホーム', 'ページが見つかりません'],
        },
      },
    ],
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./shared/empty-page/empty-page').then((module) => module.EmptyPage),
    title: 'ログイン | StockHub',
    data: { title: 'ログイン' },
  },
  {
    path: 'forbidden',
    loadComponent: () =>
      import('./shared/error-page/error-page').then((module) => module.ErrorPage),
    title: 'アクセス禁止 | StockHub',
  },
  { path: '**', redirectTo: 'not-found' },
];
