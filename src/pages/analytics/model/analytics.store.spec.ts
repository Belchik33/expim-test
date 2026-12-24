import { TestBed } from '@angular/core/testing';
import { it, expect } from 'vitest';

import { report } from './report';
import { AnalyticsStore } from './analytics.store';
import { example } from '../api/example.mock';

it('сохраняет только допустимые изменения и пересчитывает склад', async () => {
  localStorage.clear();
  TestBed.configureTestingModule({ providers: [AnalyticsStore] });
  const store: InstanceType<typeof AnalyticsStore> = TestBed.inject(AnalyticsStore);
  const loading: Promise<void> = store.load();
  expect(store.$loading()).toBe(true);
  await loading;
  expect(store.$loading()).toBe(false);
  expect(store.add(example[3]!)).toBe(false);
  expect(store.$data()).toHaveLength(6);
  expect(store.add(example[0]!)).toBe(true);
  expect(report(store.$data()).value).toBe(380000);
  await store.load();
  expect(store.$data()).toHaveLength(7);
  localStorage.clear();
});

it('не принимает расходы в поступлении и сохраняет последнюю корректную историю', async () => {
  localStorage.clear();
  TestBed.configureTestingModule({ providers: [AnalyticsStore] });
  const store: InstanceType<typeof AnalyticsStore> = TestBed.inject(AnalyticsStore);
  await store.load();
  expect(store.add({ ...example[0]!, commission: 100 })).toBe(false);
  expect(store.add({ ...example[0]!, quantity: 1.5 })).toBe(false);
  expect(store.add({ ...example[0]!, date: '2026-02-29' })).toBe(false);
  expect(report(store.$data()).total.profit).toBe(161000);
  expect(localStorage.length).toBe(0);
});
