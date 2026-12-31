import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Faq } from './faq';

describe('Faq', () => {
  let component: Faq;
  let fixture: ComponentFixture<Faq>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Faq],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(Faq);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

describe('Faq: búsqueda y temas', () => {
  let faq: Faq;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideRouter([])] });
    const fixture = TestBed.createComponent(Faq);
    fixture.componentRef.setInput('pagina', true);
    faq = fixture.componentInstance;
  });

  it('encuentra aunque se escriba sin acentos', () => {
    faq.busqueda.set('cuanto dura poder');
    expect(faq.visibles().map((p) => p.pregunta)).toContain('¿Cuánto dura un poder notarial?');
  });

  it('combina el tema con la búsqueda', () => {
    faq.tema.set('Empresas');
    expect(faq.visibles().every((p) => p.tema === 'Empresas')).toBeTrue();
    faq.busqueda.set('zzz');
    expect(faq.visibles()).toEqual([]);
  });
});
