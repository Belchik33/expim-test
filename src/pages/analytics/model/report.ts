import { allocate } from './allocate';
import { summarize } from './summarize';
import type { IOperation } from './operation.interface';
import type { IReport } from './report.interface';
import type { ISale } from './sale.interface';
import type { IQueue } from './queue.interface';
/** Сначала списываем все продажи со склада, после этого фильтруем финансы. */
export function report(data: IOperation[], from: string = '', to: string = '9999-12-31', market: string = ''): IReport {
  const queues: Map<string, IQueue> = new Map();
  const receipts: IOperation[] = [];
  const sales: ISale[] = [];
  const ordered: IOperation[] = [...data].sort((a, b) => a.date.localeCompare(b.date) || Number(!!a.market) - Number(!!b.market));
  for (const item of ordered) {
    if (item.date > to) {
      break;
    }
    const queue: IQueue = queues.get(item.product) ?? { head: 0, lots: [] };
    queues.set(item.product, queue);
    if (!item.market) {
      queue.lots.push({ ...item });
      if (item.date >= from) {
        receipts.push(item);
      }
    } else {
      const sale: ISale = allocate(item, queue);
      if (item.date >= from && (!market || item.market === market)) {
        sales.push(sale);
      }
    }
  }
  return summarize(sales, receipts, queues);
}
