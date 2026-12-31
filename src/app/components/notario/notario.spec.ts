import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Notario } from './notario';

describe('Notario', () => {
  let component: Notario;
  let fixture: ComponentFixture<Notario>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Notario],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Notario);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
