import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { LoadingService } from '../../core/loading.service';

@Component({
  selector: 'app-loading-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './loading-bar.scss',
  templateUrl: './loading-bar.html',
})
export class LoadingBar {
  protected readonly isLoading = inject(LoadingService).isLoading;
}
