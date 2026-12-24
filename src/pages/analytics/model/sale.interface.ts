import type { IMetrics } from './metrics.interface';
import type { IOperation } from './operation.interface';
/** Продажа с распределением списаний по партиям. */
export interface ISale extends IMetrics, IOperation {
  source: IOperation;
  parts: IOperation[];
}
