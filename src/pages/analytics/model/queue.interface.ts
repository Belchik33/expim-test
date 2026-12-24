import type { IOperation } from './operation.interface';
/** Партии товара и индекс первой доступной партии. */
export interface IQueue {
  lots: IOperation[];
  head: number;
}
