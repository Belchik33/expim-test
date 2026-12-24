import { Pipe, PipeTransform } from '@angular/core';

const money: Intl.NumberFormat = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', minimumFractionDigits: 0 });
/** Переводит копейки в рубли. */
@Pipe({ name: 'money' })
export class MoneyPipe implements PipeTransform {
  /** Форматирует сумму без потери копеек. */
  public transform(value: number): string {
    return money.format(value / 100);
  }
}
