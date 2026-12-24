import { Injectable } from '@angular/core';

import type { IOperation } from '../model/operation.interface';
import { example } from './example.mock';

const key: string = 'expim.history.v1';

/** Локальный источник с начальной историей. */
@Injectable({ providedIn: 'root' })
export class AnalyticsRepository {
  /** Читает сохранённые операции или исходный пример. */
  public async load(): Promise<IOperation[]> {
    const raw: string | null = localStorage.getItem(key);
    return raw === null ? example : JSON.parse(raw);
  }
  /** Заменяет историю одной записью. */
  public save(data: IOperation[]): void {
    localStorage.setItem(key, JSON.stringify(data));
  }
  /** Возвращает исходный набор. */
  public original(): IOperation[] {
    return example;
  }
}
