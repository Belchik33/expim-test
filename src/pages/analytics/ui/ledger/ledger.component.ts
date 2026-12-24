import { InputSignal, WritableSignal, ChangeDetectionStrategy, Component, input, signal } from '@angular/core';
import { DatePipe } from '@angular/common';

import { MoneyPipe } from '../money.pipe';
import type { IReport } from '../../model/report.interface';

/** Журнал поступлений и продаж с расчётом прибыли. */
@Component({
  selector: 'app-ledger',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MoneyPipe, DatePipe],
  templateUrl: './ledger.component.html',
  styleUrl: './ledger.component.scss',
})
export class LedgerComponent {
  /** История выбранного периода. */
  public readonly data: InputSignal<IReport> = input.required<IReport>();
  protected readonly $receipts: WritableSignal<boolean> = signal(false);
}
