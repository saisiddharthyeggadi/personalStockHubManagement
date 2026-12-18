export type StockStatus = 'IN_STOCK' | 'LOW' | 'OUT';
export type ItemStatus = 'ACTIVE' | 'DISCONTINUED';

export interface Item {
  id: number;
  itemCode: string;
  name: string;
  categoryId: number;
  categoryName: string;
  warehouseId: number;
  warehouseName: string;
  shelfNo: string;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  reorderPoint: number;
  unit: string;
  unitPrice: number;
  maker: string;
  spec: string;
  note: string;
  version: number;
  stockStatus: StockStatus;
  status: ItemStatus;
  pendingRequestCount: number;
}

export interface Page<T> {
  items: readonly T[];
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}

export type StatusBadgeKind = 'stock' | 'request' | 'movement';
export type RequestStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'ISSUED'
  | 'REJECTED'
  | 'CANCELLED';
export type StockMovementType = 'INBOUND' | 'OUTBOUND';

export interface StatusBadgeValueByKind {
  stock: StockStatus;
  request: RequestStatus;
  movement: StockMovementType;
}

export type StatusBadgeValue<K extends StatusBadgeKind = StatusBadgeKind> =
  StatusBadgeValueByKind[K];
