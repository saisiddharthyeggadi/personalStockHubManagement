import { ChangeDetectionStrategy, Component, computed, output, signal } from '@angular/core';

@Component({
  selector: 'app-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './header.scss',
  templateUrl: './header.html',
  host: {
    '(document:click)': 'closeOnOutsideClick($event)',
    '(document:keydown.escape)': 'closeUserMenu()',
  },
})
export class Header {
  readonly menuToggle = output<void>();

  protected readonly notificationCount = signal(3);
  protected readonly notificationBadge = computed(() => {
    const count = this.notificationCount();
    if (count <= 0) {
      return '';
    }
    return count >= 100 ? '99+' : String(count);
  });
  protected readonly user = signal({ name: 'サイ', role: '管理者', isAdmin: true });
  protected readonly avatarInitial = computed(() => this.user().name.slice(0, 1));
  protected readonly userMenuOpen = signal(false);

  protected toggleUserMenu(): void {
    this.userMenuOpen.update((open) => !open);
  }

  protected closeOnOutsideClick(event: Event): void {
    const target = event.target;
    if (target instanceof Element && !target.closest('.user')) {
      this.closeUserMenu();
    }
  }

  protected closeUserMenu(): void {
    this.userMenuOpen.set(false);
  }
}
