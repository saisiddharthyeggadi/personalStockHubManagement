import { Routes } from '@angular/router';

export const REQUESTS_ROUTES: Routes = [
  {
    path: 'new',
    loadComponent: () =>
      import('./request-new/request-new').then((module) => module.RequestNew),
    title: '新規出庫申請 | StockHub',
    data: { title: '新規出庫申請', breadcrumbs: ['ホーム', '出庫申請', '新規申請'], menuKey: 'requests' },
  },
  {
    path: ':id',
    loadComponent: () =>
      import('../shared/empty-page/empty-page').then((module) => module.EmptyPage),
    title: '出庫申請詳細 | StockHub',
    data: { title: '出庫申請詳細', breadcrumbs: ['ホーム', '出庫申請一覧', '出庫申請詳細'], menuKey: 'requests' },
  },
  {
    path: '',
    loadComponent: () =>
      import('../shared/empty-page/empty-page').then((module) => module.EmptyPage),
    title: '出庫申請一覧 | StockHub',
    data: { title: '出庫申請一覧', breadcrumbs: ['ホーム', '出庫申請一覧'], menuKey: 'requests' },
  },
];
