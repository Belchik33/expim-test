import { DatePipe } from '@angular/common';
import { InputSignal, WritableSignal, ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

import { MarginPipe } from '../margin.pipe';
import { MoneyPipe } from '../money.pipe';
import type { IReport } from '../../model/report.interface';

/** Сравнение товаров и площадок с расшифровкой остатков. */
@Component({
  selector: 'app-breakdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, MoneyPipe, MarginPipe],
  templateUrl: './breakdown.component.html',
  styleUrl: './breakdown.component.scss',
})
export class BreakdownComponent {
  /** Срез отчёта. */
  public readonly data: InputSignal<IReport> = input.required<IReport>();
  protected readonly $tab: WritableSignal<number> = signal(0);
}
