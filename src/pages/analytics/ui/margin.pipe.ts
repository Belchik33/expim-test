import { Pipe, PipeTransform } from '@angular/core';

import type { IMetrics } from '../model/metrics.interface';

const percent: Intl.NumberFormat = new Intl.NumberFormat('ru-RU', { style: 'percent', maximumFractionDigits: 2 });
/** Маржа по суммам периода. */
@Pipe({ name: 'margin' })
export class MarginPipe implements PipeTransform {
  /** Не делит на нулевую выручку. */
  public transform(row: IMetrics): string {
    return row.revenue ? percent.format(row.profit / row.revenue) : '—';
  }
}
