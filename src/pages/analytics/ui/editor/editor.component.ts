import { InputSignal, OutputEmitterRef, ChangeDetectionStrategy, Component, input, output, inject } from '@angular/core';
import { FormGroup, FormControl, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ButtonModule } from 'primeng/button';

import type { IOperation } from '../../model/operation.interface';

/** Ввод партии или продажи с расходами в рублях. */
@Component({
  selector: 'app-editor',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, ButtonModule],
  templateUrl: './editor.component.html',
  styleUrl: './editor.component.scss',
})
export class EditorComponent {
  /** Режим ввода операции. */
  public readonly sale: InputSignal<boolean> = input.required<boolean>();
  /** Существующие позиции. */
  public readonly products: InputSignal<string[]> = input.required<string[]>();
  /** Подтверждение формы. */
  public readonly save: OutputEmitterRef<IOperation> = output<IOperation>();
  /** Закрытие формы. */
  public readonly dismiss: OutputEmitterRef<void> = output<void>();
  protected readonly form: FormGroup<{
    date: FormControl<string>;
    product: FormControl<string>;
    market: FormControl<'Ozon' | 'WB'>;
    quantity: FormControl<number>;
    price: FormControl<number | null>;
    commission: FormControl<number>;
    delivery: FormControl<number>;
    ads: FormControl<number>;
  }> = inject(FormBuilder).nonNullable.group({
    date: ['', Validators.required],
    product: ['', Validators.required],
    market: ['Ozon' as 'WB' | 'Ozon'],
    quantity: [1, Validators.required],
    price: [null as number | null, Validators.required],
    commission: 0,
    delivery: 0,
    ads: 0,
  });
  protected readonly fields: { key: 'commission' | 'delivery' | 'ads'; label: string }[] = [
    { key: 'commission', label: 'Комиссия' },
    { key: 'delivery', label: 'Логистика' },
    { key: 'ads', label: 'Реклама' },
  ];
  protected submit(): void {
    const value: ReturnType<typeof this.form.getRawValue> = this.form.getRawValue();
    if (this.form.invalid || !value.price) {
      return;
    }
    this.save.emit({
      ...value,
      product: value.product.trim(),
      market: this.sale() ? value.market : null,
      price: Math.round(value.price * 100),
      commission: Math.round(value.commission * 100),
      delivery: Math.round(value.delivery * 100),
      ads: Math.round(value.ads * 100),
    });
  }
}
