import { computed, Signal, InputSignal, ChangeDetectionStrategy, Component, input } from '@angular/core';

import { MarginPipe } from '../margin.pipe';
import { MoneyPipe } from '../money.pipe';
import type { IReport } from '../../model/report.interface';

/** Итоги периода и распределение расходов. */
@Component({
  selector: 'app-overview',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoneyPipe, MarginPipe],
  templateUrl: './overview.component.html',
  styleUrl: './overview.component.scss',
})
export class OverviewComponent {
  /** Текущий срез. */
  public readonly data: InputSignal<IReport> = input.required<IReport>();
  protected readonly abs: typeof Math.abs = Math.abs;
  protected readonly $maximum: Signal<number> = computed(() => {
    return this.data().products.reduce((largest, row) => Math.max(largest, Math.abs(row.profit)), 1);
  });
}
