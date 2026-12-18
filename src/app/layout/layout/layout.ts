import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';
import { LoadingBar } from '../loading-bar/loading-bar';
import { Sidebar } from '../sidebar/sidebar';
import { ToastRegion } from '../toast-region/toast-region';

@Component({
  imports: [RouterOutlet, Header, Sidebar, Footer, LoadingBar, ToastRegion],
  selector: 'app-layout',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './layout.scss',
  templateUrl: './layout.html',
})
export class Layout {
  protected readonly sidebarOpen = signal(window.innerWidth >= 768);

  protected toggleSidebar(): void {
    this.sidebarOpen.update((open) => !open);
  }
}
