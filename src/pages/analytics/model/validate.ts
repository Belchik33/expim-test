import type { IOperation } from './operation.interface';
import { report } from './report';

const datePattern: RegExp = /^[1-9]\d{3}-\d{2}-\d{2}$/;

function valid(item: IOperation): boolean {
  const date: Date = new Date(item.date);
  const sums: number[] = [item.price, item.ads, item.delivery, item.commission];
  const iso: string = Number.isFinite(date.getTime()) ? date.toISOString() : '';
  return (
    typeof item.date === 'string' &&
    (item.market !== null || (item.commission === 0 && item.delivery === 0 && item.ads === 0)) &&
    datePattern.test(item.date) &&
    Number.isFinite(date.getTime()) &&
    iso.startsWith(item.date) &&
    typeof item.product === 'string' &&
    item.product.trim().length > 0 &&
    item.product.length <= 60 &&
    [null, 'Ozon', 'WB'].includes(item.market) &&
    Number.isSafeInteger(item.quantity) &&
    item.quantity > 0 &&
    item.price > 0 &&
    sums.every((value) => Number.isSafeInteger(value) && value >= 0)
  );
}

/** Проверяет всю историю до замены сохранённых операций. */
export function validate(data: IOperation[]): void {
  if (!Array.isArray(data) || !data.every(valid)) {
    throw new Error('Проверьте дату, товар, количество и суммы.');
  }
  const volume: number = data.reduce((sum, row) => sum + row.price * row.quantity + row.ads + row.delivery + row.commission, 0);
  if (!Number.isSafeInteger(volume)) {
    throw new Error('Слишком большая сумма операций.');
  }
  report(data);
}
