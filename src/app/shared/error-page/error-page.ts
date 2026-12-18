import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-error-page',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './error-page.html',
  styleUrl: './error-page.scss',
})
export class ErrorPage {
  readonly code = input<'404' | '403'>('404');
  private readonly route = inject(ActivatedRoute);
  protected readonly resolvedCode = computed(() =>
    this.route.snapshot.routeConfig?.path === 'forbidden' ? '403' : this.code(),
  );
}
