/** Одна партия или продажа. Денежные поля в копейках. */
export interface IOperation {
  date: string;
  product: string;
  quantity: number;
  price: number;
  market: 'Ozon' | 'WB' | null;
  commission: number;
  delivery: number;
  ads: number;
}
