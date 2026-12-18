import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../layout/page-header/page-header';

@Component({
  selector: 'app-request-new',
  imports: [RouterLink, PageHeader],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './request-new.html',
})
export class RequestNew {
  readonly itemId = input<string>();
}
