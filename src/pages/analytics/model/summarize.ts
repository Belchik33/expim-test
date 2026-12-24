import type { IQueue } from './queue.interface';
import type { IMetrics } from './metrics.interface';
import type { IOperation } from './operation.interface';
import type { IReport } from './report.interface';
import type { ISale } from './sale.interface';

function amount(item: IOperation): number {
  return item.price * item.quantity;
}

function totals(sales: ISale[], name: string): IMetrics {
  const result: IMetrics = { name, revenue: 0, cost: 0, profit: 0, expenses: 0, ads: 0, commission: 0, delivery: 0 };
  for (const sale of sales) {
    result.revenue += sale.revenue;
    result.cost += sale.cost;
    result.expenses += sale.expenses;
    result.profit += sale.profit;
    result.ads += sale.ads;
    result.commission += sale.commission;
    result.delivery += sale.delivery;
  }
  return result;
}

function groups(sales: ISale[], key: 'market' | 'product'): IMetrics[] {
  const names: Set<string> = new Set(sales.map((sale) => sale[key] ?? ''));
  return [...names].map((name) =>
    totals(
      sales.filter((sale) => sale[key] === name),
      name,
    ),
  );
}

function inventory(queues: Map<string, IQueue>): IReport['stock'] {
  return Array.from(queues, ([name, queue]) => {
    const matches: IOperation[] = queue.lots.slice(queue.head);
    return {
      name,
      lots: matches,
      quantity: matches.reduce((sum, lot) => sum + lot.quantity, 0),
      value: matches.reduce((sum, lot) => sum + amount(lot), 0),
    };
  });
}

/** Группирует продажи и оценивает непроданные партии. */
export function summarize(sales: ISale[], receipts: IOperation[], queues: Map<string, IQueue>): IReport {
  const stock: IReport['stock'] = inventory(queues);
  const value: number = stock.reduce((sum, row) => sum + row.value, 0);
  return {
    sales,
    receipts,
    stock,
    value,
    total: totals(sales, 'Итого'),
    products: groups(sales, 'product'),
    markets: groups(sales, 'market'),
  };
}
