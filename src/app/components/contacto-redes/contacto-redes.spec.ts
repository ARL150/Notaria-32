import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { ContactoRedes } from './contacto-redes';

describe('ContactoRedes', () => {
  let component: ContactoRedes;
  let fixture: ComponentFixture<ContactoRedes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContactoRedes],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContactoRedes);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('exige el nombre y arma el mensaje que se envía por WhatsApp', async () => {
    const form = (fixture.nativeElement as HTMLElement).querySelector('form')!;
    expect(component).toBeTruthy();
    expect(form.checkValidity()).toBeFalse();

    const escribir = (selector: string, valor: string, evento = 'input') => {
      const campo = form.querySelector<HTMLInputElement>(selector)!;
      campo.value = valor;
      campo.dispatchEvent(new Event(evento));
    };
    escribir('[autocomplete=name]', 'Ana López');
    escribir('select', 'Donaciones', 'change');
    escribir('textarea', '¿Qué días atienden?');
    await fixture.whenStable();

    expect(form.checkValidity()).toBeTrue();
    expect(form.action).toBe('https://wa.me/524491738984');
    expect(new FormData(form).get('text')).toBe(
      'Hola, soy Ana López. Me gustaría recibir información sobre el trámite: Donaciones. ¿Qué días atienden?',
    );
    expect([...new FormData(form).keys()]).toEqual(['text']);
  });
});
