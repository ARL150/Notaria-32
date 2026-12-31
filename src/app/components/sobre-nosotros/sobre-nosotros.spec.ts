import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { SobreNosotros } from './sobre-nosotros';

describe('SobreNosotros', () => {
  let component: SobreNosotros;
  let fixture: ComponentFixture<SobreNosotros>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SobreNosotros],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(SobreNosotros);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
