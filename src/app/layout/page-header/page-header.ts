import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, of } from 'rxjs';

interface PageHeaderRouteData {
  title?: unknown;
  breadcrumbs?: unknown;
}

@Component({
  selector: 'app-page-header',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './page-header.scss',
  templateUrl: './page-header.html',
})
export class PageHeader {
  private readonly route = inject(ActivatedRoute, { optional: true });
  private readonly initialRouteData: PageHeaderRouteData = (() => {
    const snapshotData = this.route?.snapshot.data;
    return {
      title: typeof snapshotData?.['title'] === 'string' ? snapshotData['title'] : undefined,
      breadcrumbs: Array.isArray(snapshotData?.['breadcrumbs'])
        ? snapshotData['breadcrumbs']
        : undefined,
    };
  })();
  private readonly routeData = toSignal(
    this.route?.data.pipe(
      map((data): PageHeaderRouteData => ({
        title: typeof data['title'] === 'string' ? data['title'] : undefined,
        breadcrumbs: Array.isArray(data['breadcrumbs'])
          ? data['breadcrumbs'].filter((crumb): crumb is string => typeof crumb === 'string')
          : undefined,
      })),
    ) ?? of<PageHeaderRouteData>({}),
    { initialValue: this.initialRouteData },
  );
  readonly pageTitle = input('');
  readonly breadcrumbs = input<string[]>();
  protected readonly resolvedPageTitle = computed(() => {
    const title = this.routeData().title;
    return typeof title === 'string' && title.trim() !== '' ? title : this.pageTitle();
  });
  protected readonly resolvedBreadcrumbs = computed(() => {
    const breadcrumbs = this.routeData().breadcrumbs;
    return Array.isArray(breadcrumbs) && breadcrumbs.every((crumb) => typeof crumb === 'string')
      ? breadcrumbs
      : (this.breadcrumbs() ?? []);
  });
}
