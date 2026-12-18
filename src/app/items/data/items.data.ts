import { Item } from '../../core/models/item.model';

type ItemFixture = Omit<Item, 'availableQuantity' | 'unitPrice' | 'maker' | 'spec' | 'note' | 'version'>;

const fixtures: ItemFixture[] = [
  { id: 1, itemCode: 'ITM-0001', name: 'コピー用紙 A4', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-01-01', quantity: 48, reservedQuantity: 10, reorderPoint: 20, unit: '箱', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 2, itemCode: 'ITM-0002', name: 'コピー用紙 A3', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-01-02', quantity: 12, reservedQuantity: 0, reorderPoint: 10, unit: '箱', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 3, itemCode: 'ITM-0003', name: 'ボールペン 黒', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-02-01', quantity: 230, reservedQuantity: 0, reorderPoint: 100, unit: '本', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 4, itemCode: 'ITM-0004', name: 'ボールペン 赤', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-02-02', quantity: 85, reservedQuantity: 0, reorderPoint: 100, unit: '本', stockStatus: 'LOW', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 5, itemCode: 'ITM-0005', name: '付箋 75×75', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-02-03', quantity: 160, reservedQuantity: 0, reorderPoint: 50, unit: '冊', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 6, itemCode: 'ITM-0006', name: 'クリアファイル A4', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-03-01', quantity: 0, reservedQuantity: 0, reorderPoint: 20, unit: 'パック', stockStatus: 'OUT', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 7, itemCode: 'ITM-0007', name: 'ホッチキス針', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-03-02', quantity: 75, reservedQuantity: 0, reorderPoint: 30, unit: '箱', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 8, itemCode: 'ITM-0008', name: '段ボール箱 S', categoryId: 2, categoryName: '梱包資材', warehouseId: 2, warehouseName: '東京第2', shelfNo: 'B-01-01', quantity: 420, reservedQuantity: 0, reorderPoint: 200, unit: '枚', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 1 },
  { id: 9, itemCode: 'ITM-0009', name: '段ボール箱 M', categoryId: 2, categoryName: '梱包資材', warehouseId: 2, warehouseName: '東京第2', shelfNo: 'B-01-02', quantity: 180, reservedQuantity: 20, reorderPoint: 200, unit: '枚', stockStatus: 'LOW', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 10, itemCode: 'ITM-0010', name: '段ボール箱 L', categoryId: 2, categoryName: '梱包資材', warehouseId: 2, warehouseName: '東京第2', shelfNo: 'B-01-03', quantity: 95, reservedQuantity: 0, reorderPoint: 50, unit: '枚', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 11, itemCode: 'ITM-0011', name: 'ラベルシール A4', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-04-01', quantity: 8, reservedQuantity: 7, reorderPoint: 10, unit: '冊', stockStatus: 'LOW', status: 'ACTIVE', pendingRequestCount: 2 },
  { id: 12, itemCode: 'ITM-0012', name: '封筒 長形3号', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-04-02', quantity: 30, reservedQuantity: 30, reorderPoint: 10, unit: '枚', stockStatus: 'OUT', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 13, itemCode: 'ITM-0013', name: 'コピー用紙 B5', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-05-01', quantity: 1500, reservedQuantity: 500, reorderPoint: 300, unit: '枚', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 14, itemCode: 'ITM-0014', name: '結束バンド', categoryId: 3, categoryName: '工具・備品', warehouseId: 2, warehouseName: '東京第2', shelfNo: 'B-02-01', quantity: 1200, reservedQuantity: 201, reorderPoint: 1000, unit: '本', stockStatus: 'LOW', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 15, itemCode: 'ITM-0015', name: 'ボールペン 青', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-02-04', quantity: 1002, reservedQuantity: 3, reorderPoint: 500, unit: '本', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 1 },
  { id: 16, itemCode: 'ITM-0016', name: '作業用手袋', categoryId: 4, categoryName: '安全用品', warehouseId: 3, warehouseName: '大阪第1', shelfNo: 'C-01-01', quantity: 1000, reservedQuantity: 1, reorderPoint: 1000, unit: '双', stockStatus: 'LOW', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 17, itemCode: 'ITM-0017', name: 'マスク', categoryId: 4, categoryName: '安全用品', warehouseId: 3, warehouseName: '大阪第1', shelfNo: 'C-01-02', quantity: 5, reservedQuantity: 5, reorderPoint: 20, unit: '箱', stockStatus: 'OUT', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 18, itemCode: 'ITM-0018', name: 'ヘルメット 旧型', categoryId: 4, categoryName: '安全用品', warehouseId: 3, warehouseName: '大阪第1', shelfNo: 'C-02-01', quantity: 20, reservedQuantity: 8, reorderPoint: 10, unit: '個', stockStatus: 'IN_STOCK', status: 'DISCONTINUED', pendingRequestCount: 0 },
  { id: 19, itemCode: 'ITM-0019', name: '蛍光ペン 黄', categoryId: 1, categoryName: '事務用品', warehouseId: 1, warehouseName: '東京第1', shelfNo: 'A-06-01', quantity: 0, reservedQuantity: 0, reorderPoint: 5, unit: '本', stockStatus: 'OUT', status: 'DISCONTINUED', pendingRequestCount: 1 },
  { id: 20, itemCode: 'ITM-0020', name: '梱包テープ', categoryId: 2, categoryName: '梱包資材', warehouseId: 2, warehouseName: '東京第2', shelfNo: 'B-03-01', quantity: 50, reservedQuantity: 1, reorderPoint: 20, unit: '巻', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 21, itemCode: 'ITM-0021', name: '安全ベスト', categoryId: 4, categoryName: '安全用品', warehouseId: 3, warehouseName: '大阪第1', shelfNo: 'C-02-02', quantity: 33, reservedQuantity: 3, reorderPoint: 30, unit: '着', stockStatus: 'LOW', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 22, itemCode: 'ITM-0022', name: '工具箱', categoryId: 3, categoryName: '工具・備品', warehouseId: 3, warehouseName: '大阪第1', shelfNo: 'C-03-01', quantity: 100, reservedQuantity: 0, reorderPoint: 50, unit: '個', stockStatus: 'IN_STOCK', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 23, itemCode: 'ITM-0023', name: 'カッターナイフ替刃', categoryId: 3, categoryName: '工具・備品', warehouseId: 3, warehouseName: '大阪第1', shelfNo: 'C-03-02', quantity: 1, reservedQuantity: 1, reorderPoint: 10, unit: '枚', stockStatus: 'OUT', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 24, itemCode: 'ITM-0024', name: '脚立 4段', categoryId: 3, categoryName: '工具・備品', warehouseId: 3, warehouseName: '大阪第1', shelfNo: 'C-04-01', quantity: 2, reservedQuantity: 1, reorderPoint: 2, unit: '台', stockStatus: 'LOW', status: 'ACTIVE', pendingRequestCount: 0 },
  { id: 25, itemCode: 'ITM-0025', name: '安全靴 旧モデル', categoryId: 4, categoryName: '安全用品', warehouseId: 3, warehouseName: '大阪第1', shelfNo: 'C-04-02', quantity: 2400, reservedQuantity: 0, reorderPoint: 400, unit: '足', stockStatus: 'IN_STOCK', status: 'DISCONTINUED', pendingRequestCount: 0 },
];

export const ITEMS: Item[] = fixtures.map((item) => ({
  ...item,
  availableQuantity: item.quantity - item.reservedQuantity,
  unitPrice: 2980,
  maker: '',
  spec: '',
  note: '',
  version: 1,
}));
