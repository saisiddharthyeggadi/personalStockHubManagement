import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  {
    path: 'users/new',
    loadComponent: () =>
      import('../shared/empty-page/empty-page').then((module) => module.EmptyPage),
    title: 'ユーザー登録 | StockHub',
    data: { title: 'ユーザー登録', breadcrumbs: ['ホーム', 'ユーザー管理', 'ユーザー登録'], menuKey: 'admin-users' },
  },
  {
    path: 'users/:id/edit',
    loadComponent: () =>
      import('../shared/empty-page/empty-page').then((module) => module.EmptyPage),
    title: 'ユーザー編集 | StockHub',
    data: { title: 'ユーザー編集', breadcrumbs: ['ホーム', 'ユーザー管理', 'ユーザー編集'], menuKey: 'admin-users' },
  },
  {
    path: 'users',
    loadComponent: () =>
      import('../shared/empty-page/empty-page').then((module) => module.EmptyPage),
    title: 'ユーザー管理 | StockHub',
    data: { title: 'ユーザー管理', breadcrumbs: ['ホーム', 'ユーザー管理'], menuKey: 'admin-users' },
  },
];
