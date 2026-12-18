import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface MenuItem {
  icon: string;
  label: string;
  route?: string;
  exact?: boolean;
  badge?: number;
}

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './sidebar.scss',
  templateUrl: './sidebar.html',
  host: { '[class.closed]': '!open()' },
})
export class Sidebar {
  readonly open = input(true);

  protected readonly menuItems: MenuItem[] = [
    { icon: '🏠', label: 'ダッシュボード', route: '/dashboard', exact: true },
    { icon: '📦', label: '備品一覧（在庫照会）', route: '/items' },
    { icon: '📄', label: '出庫申請一覧', route: '/requests' },
    { icon: '🔔', label: '通知', route: '/notifications' },
  ];

  protected readonly adminMenuItems: MenuItem[] = [
    { icon: '✅', label: '承認・出庫管理', route: '/approvals', badge: 4 },
    { icon: '👥', label: 'ユーザー管理', route: '/admin/users' },
  ];
}
