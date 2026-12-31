import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Ubicacion } from './ubicacion';

describe('Ubicacion', () => {
  let component: Ubicacion;
  let fixture: ComponentFixture<Ubicacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ubicacion],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ubicacion);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
