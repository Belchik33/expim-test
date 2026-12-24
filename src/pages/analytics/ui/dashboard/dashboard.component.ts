import { ChangeDetectionStrategy, Component, computed, Signal, inject, signal, OnInit, WritableSignal } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { toSignal } from '@angular/core/rxjs-interop';
import { ButtonModule } from 'primeng/button';
import { Dialog } from 'primeng/dialog';

import { report } from '../../model/report';
import type { IReport } from '../../model/report.interface';
import { AnalyticsStore } from '../../model/analytics.store';
import type { IOperation } from '../../model/operation.interface';
import { OverviewComponent } from '../overview/overview.component';
import { BreakdownComponent } from '../breakdown/breakdown.component';
import { LedgerComponent } from '../ledger/ledger.component';
import { EditorComponent } from '../editor/editor.component';

/** Связывает фильтры, отчёт и диалоги ввода операций. */
@Component({
  selector: 'app-dashboard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, Dialog, ButtonModule, OverviewComponent, BreakdownComponent, LedgerComponent, EditorComponent],
  providers: [AnalyticsStore],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
})
export class DashboardComponent implements OnInit {
  protected readonly store: InstanceType<typeof AnalyticsStore> = inject(AnalyticsStore);
  protected readonly $dialog: WritableSignal<string> = signal('');
  protected readonly filters: FormGroup<{ from: FormControl<string>; to: FormControl<string>; market: FormControl<string> }> = inject(
    FormBuilder,
  ).nonNullable.group({ from: '', to: '', market: '' });
  private readonly $period: Signal<Partial<ReturnType<typeof this.filters.getRawValue>>> = toSignal(this.filters.valueChanges, {
    initialValue: this.filters.getRawValue(),
  });
  protected readonly $summary: Signal<IReport> = computed(() => {
    const { from, to, market } = this.$period();
    return report(this.store.$data(), from, to || undefined, market);
  });
  protected readonly $badDates: WritableSignal<Record<string, boolean>> = signal({});
  protected readonly $invalid: Signal<boolean> = computed(() => {
    const { from, to } = this.$period();
    const bad: boolean[] = Object.values(this.$badDates());
    return bad.some(Boolean) || !!(from && to && from > to);
  });
  protected checkDate(field: string, input: HTMLInputElement): void {
    this.$badDates.update((previous) => ({ ...previous, [field]: !input.validity.valid }));
  }
  protected resetFilters(): void {
    this.$badDates.set({});
    this.filters.reset();
  }
  /** Загружает последнюю сохранённую историю. */
  public ngOnInit(): void {
    void this.store.load();
  }
  protected close(): void {
    this.$dialog.set('');
    if (this.store.$ready()) {
      this.store.clearError();
    }
  }
  protected save(item?: IOperation): void {
    if (item ? this.store.add(item) : this.store.reset()) {
      this.resetFilters();
      this.close();
    }
  }
}
