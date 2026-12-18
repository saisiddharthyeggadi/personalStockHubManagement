import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

interface EmptyPageRouteData {
  title?: unknown;
}

@Component({
  selector: 'app-empty-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './empty-page.html',
})
export class EmptyPage {
  protected readonly title = (() => {
    const routeData = inject(ActivatedRoute).snapshot.data as EmptyPageRouteData;
    const title = routeData.title;
    return typeof title === 'string' && title.trim() !== '' ? title : '未実装画面';
  })();
}
