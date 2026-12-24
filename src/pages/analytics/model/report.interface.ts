import type { IMetrics } from './metrics.interface';
import type { IOperation } from './operation.interface';
import type { ISale } from './sale.interface';
/** Финансы за период и общий склад на конец периода. */
export interface IReport {
  sales: ISale[];
  receipts: IOperation[];
  total: IMetrics;
  products: IMetrics[];
  markets: IMetrics[];
  stock: { lots: IOperation[]; name: string; quantity: number; value: number }[];
  value: number;
}
