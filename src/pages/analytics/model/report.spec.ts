import { expect, it } from 'vitest';

import { example } from '../api/example.mock';
import { report } from './report';
import type { IReport } from './report.interface';

it('списывает партии по очереди и сверяет итог с заданием', () => {
  const result: IReport = report(example);
  expect(result.sales[0]?.parts.map((part) => part.price)).toEqual([80000, 100000]);
  expect(result.total).toMatchObject({ revenue: 690000, cost: 400000, expenses: 129000, profit: 161000 });
  expect(result.value).toBe(280000);
  expect(result.stock.map((item) => item.quantity)).toEqual([1, 3]);
});
it('учитывает продажи до периода и общий склад при фильтрации WB', () => {
  const result: IReport = report(example, '2026-12-06', '2026-12-06', 'WB');
  expect(result.total).toMatchObject({ profit: 20000, cost: 100000 });
  expect(result.value).toBe(400000);
});
it('проверяет будущие списания при вставке задним числом', () => {
  expect(() => report([...example, { ...example[3]!, date: '2026-12-04' }])).toThrow('Недостаточно');
});

it('раскрывает только непроданные части партий в порядке FIFO', () => {
  const result: IReport = report(example);
  expect(result.stock[0]).toMatchObject({ lots: [{ date: '2026-12-03', quantity: 1, price: 100000 }] });
});
