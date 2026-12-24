import { computed, inject, Signal, Type } from '@angular/core';
import { signalStore, withState, withMethods, withComputed, patchState } from '@ngrx/signals';

import { AnalyticsRepository } from '../api/analytics.repository';
import type { IOperation } from './operation.interface';
import { validate } from './validate';

interface IAnalyticsStore {
  $data: Signal<IOperation[]>;
  $products: Signal<string[]>;
  $loading: Signal<boolean>;
  $ready: Signal<boolean>;
  $error: Signal<string>;
  load(): Promise<void>;
  clearError(): void;
  add(item: IOperation): boolean;
  reset(): boolean;
}
function names(rows: IOperation[]): string[] {
  return rows.map((item) => item.product);
}
const initial: { $data: IOperation[]; $loading: boolean; $error: string; $ready: boolean } = {
  $data: [],
  $loading: false,
  $error: '',
  $ready: false,
};
/** Состояние одного экрана, включая проверку операций перед сохранением. */
export const AnalyticsStore: Type<IAnalyticsStore> = signalStore(
  withState(initial),
  withComputed(({ $data }) => ({
    $products: computed(() => [...new Set(names($data()))]),
  })),
  withMethods((store, repository: AnalyticsRepository = inject(AnalyticsRepository)) => ({
    async load(): Promise<void> {
      patchState(store, { $loading: true, $error: '' });
      try {
        const data: IOperation[] = await repository.load();
        validate(data);
        patchState(store, { $data: data, $ready: true });
      } catch {
        patchState(store, { $error: 'Не удалось прочитать историю. Проверьте доступ к хранилищу или восстановите пример.' });
      } finally {
        patchState(store, { $loading: false });
      }
    },
    clearError(): void {
      patchState(store, { $error: '' });
    },
  })),
  withMethods((store, repository: AnalyticsRepository = inject(AnalyticsRepository)) => {
    function commit(data: IOperation[]): boolean {
      try {
        validate(data);
        repository.save(data);
        patchState(store, { $data: data, $ready: true, $error: '' });
        return true;
      } catch (error) {
        const message: string =
          error instanceof Error && !(error instanceof DOMException) ? error.message : 'Не удалось сохранить данные в браузере.';
        patchState(store, { $error: message });
        return false;
      }
    }
    return {
      add: (item: IOperation) => commit([...store.$data(), item]),
      reset: () => commit(repository.original()),
    };
  }),
);
