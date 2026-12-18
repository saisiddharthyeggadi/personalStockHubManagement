import { KpiTone } from './kpi-card/kpi-card';

export interface Kpi {
  label: string;
  value: number;
  unit: string;
  tone: KpiTone;
  badge?: string;
}

export type RequestTone = 'default' | 'info' | 'danger';

export interface MyRequestSummary {
  label: string;
  count: number;
  tone: RequestTone;
}

export type ActivityStatus = '承認待ち' | '出庫待ち' | '出庫済' | '却下';

export interface Activity {
  status: ActivityStatus;
  itemCode: string;
  itemName: string;
  quantity: number;
  unit: string;
  requester: string;
  requestedAt: string;
}
