import type { IOperation } from '../model/operation.interface';

const receipt: Pick<IOperation, 'market' | 'commission' | 'delivery' | 'ads'> = { market: null, commission: 0, delivery: 0, ads: 0 };
/** Исходная история операций. */
export const example: IOperation[] = [
  { ...receipt, date: '2026-12-01', product: 'Товар А', quantity: 1, price: 80000 },
  { ...receipt, date: '2026-12-03', product: 'Товар А', quantity: 3, price: 100000 },
  { ...receipt, date: '2026-12-04', product: 'Товар Б', quantity: 5, price: 60000 },
  { date: '2026-12-05', product: 'Товар А', quantity: 2, price: 150000, market: 'Ozon', commission: 30000, delivery: 10000, ads: 15000 },
  { date: '2026-12-06', product: 'Товар А', quantity: 1, price: 150000, market: 'WB', commission: 15000, delivery: 5000, ads: 10000 },
  { date: '2026-12-07', product: 'Товар Б', quantity: 2, price: 120000, market: 'Ozon', commission: 24000, delivery: 12000, ads: 8000 },
];
