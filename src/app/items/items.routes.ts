import { Routes } from '@angular/router';

export const ITEMS_ROUTES: Routes = [
  {
    path: 'new',
    loadComponent: () =>
      import('../shared/empty-page/empty-page').then((module) => module.EmptyPage),
    title: '備品登録 | StockHub',
    data: { title: '備品登録', breadcrumbs: ['ホーム', '備品一覧', '備品登録'], menuKey: 'items' },
  },
  {
    path: ':id/edit',
    loadComponent: () =>
      import('../shared/empty-page/empty-page').then((module) => module.EmptyPage),
    title: '備品編集 | StockHub',
    data: { title: '備品編集', breadcrumbs: ['ホーム', '備品一覧', '備品詳細', '備品編集'], menuKey: 'items' },
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./item-detail/item-detail').then((module) => module.ItemDetail),
    title: '備品詳細 | StockHub',
    data: { title: '備品詳細', breadcrumbs: ['ホーム', '備品一覧', '備品詳細'], menuKey: 'items' },
  },
  {
    path: '',
    loadComponent: () => import('./item-list/item-list').then((module) => module.ItemList),
    title: '備品一覧 | StockHub',
    data: {
      title: '備品一覧（在庫照会）',
      breadcrumbs: ['ホーム', '備品一覧'],
      menuKey: 'items',
    },
  },
];
