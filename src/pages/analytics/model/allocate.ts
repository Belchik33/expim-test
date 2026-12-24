import type { IOperation } from './operation.interface';
import type { ISale } from './sale.interface';
function amount(item: IOperation): number {
  return item.price * item.quantity;
}

/** Списывает единицы от головы очереди одного товара. */
export function allocate(item: IOperation, queue: { lots: IOperation[]; head: number }): ISale {
  let remaining: number = item.quantity;
  const parts: IOperation[] = [];
  while (remaining && queue.head < queue.lots.length) {
    const lot: IOperation = queue.lots[queue.head]!;

    const quantity: number = Math.min(remaining, lot.quantity);
    parts.push({ ...lot, quantity });
    lot.quantity -= quantity;
    remaining -= quantity;
    if (!lot.quantity) {
      queue.head++;
    }
  }
  if (remaining) {
    throw new Error(`Недостаточно товара на ${item.date} · ${item.product}. Не хватает ${remaining} шт.`);
  }
  const cost: number = parts.reduce((sum, part) => sum + amount(part), 0);
  const revenue: number = amount(item);
  const expenses: number = item.ads + item.commission + item.delivery;
  return { ...item, source: item, name: item.product, parts, cost, revenue, expenses, profit: revenue - cost - expenses };
}
