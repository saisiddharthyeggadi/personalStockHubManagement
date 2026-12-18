import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../layout/page-header/page-header';
import { QuantityPipe } from '../../items/pipes/quantity.pipe';
import { Activity, ActivityStatus, Kpi, MyRequestSummary } from '../dashboard.model';
import { KpiCard } from '../kpi-card/kpi-card';

@Component({
  imports: [PageHeader, QuantityPipe, KpiCard],
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './dashboard.scss',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  protected readonly kpis: Kpi[] = [
    { label: '登録品目数（取扱中）', value: 38, unit: '品目', tone: 'default' },
    { label: '在庫少', value: 6, unit: '品目', tone: 'warning' },
    { label: '在庫切れ', value: 3, unit: '品目', tone: 'danger' },
    { label: '承認待ち', value: 4, unit: '件', tone: 'info', badge: '管理者' },
    { label: '出庫遅延', value: 2, unit: '件', tone: 'danger' },
  ];
  protected readonly myRequests: MyRequestSummary[] = [
    { label: '承認待ち', count: 0, tone: 'default' },
    { label: '出庫待ち（受取可能）', count: 1, tone: 'info' },
    { label: '受取予定日超過', count: 0, tone: 'danger' },
  ];

  protected readonly activities: Activity[] = [
    {
      status: '承認待ち',
      itemCode: 'ITM-0008',
      itemName: '段ボール箱 S',
      quantity: 50,
      unit: '枚',
      requester: '中村 大輔',
      requestedAt: '10/08 10:00',
    },
    {
      status: '出庫待ち',
      itemCode: 'ITM-0001',
      itemName: 'コピー用紙 A4',
      quantity: 10,
      unit: '箱',
      requester: '佐藤 花子',
      requestedAt: '10/07 10:00',
    },
    {
      status: '承認待ち',
      itemCode: 'ITM-0003',
      itemName: 'ボールペン 黒',
      quantity: 20,
      unit: '本',
      requester: '伊藤 翔',
      requestedAt: '10/07 10:00',
    },
    {
      status: '出庫済',
      itemCode: 'ITM-0004',
      itemName: 'ボールペン 赤',
      quantity: 20,
      unit: '本',
      requester: '佐藤 花子',
      requestedAt: '10/03 10:00',
    },
    {
      status: '却下',
      itemCode: 'ITM-0024',
      itemName: '脚立 4段',
      quantity: 1,
      unit: '台',
      requester: '伊藤 翔',
      requestedAt: '09/30 10:00',
    },
  ];

  protected readonly statusClass: Record<ActivityStatus, string> = {
    承認待ち: 'pending',
    出庫待ち: 'waiting',
    出庫済: 'done',
    却下: 'rejected',
  };
}
