import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ToastService } from '../../core/toast.service';

@Component({
  selector: 'app-toast-region',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './toast-region.scss',
  templateUrl: './toast-region.html',
})
export class ToastRegion {
  protected readonly toastService = inject(ToastService);
}
