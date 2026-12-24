import { ComponentFixture, TestBed } from '@angular/core/testing';
import { expect, it } from 'vitest';

import { AppComponent } from './app.component';
import { appConfig } from './app.config';

it('создаёт корневой компонент с областью маршрутизации', () => {
  TestBed.configureTestingModule({ imports: [AppComponent], providers: appConfig.providers });
  const fixture: ComponentFixture<AppComponent> = TestBed.createComponent(AppComponent);
  fixture.detectChanges();
  expect(fixture.nativeElement.querySelector('router-outlet')).toBeTruthy();
});
