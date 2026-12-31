import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Documentos } from './documentos';

describe('Documentos', () => {
  it('cuenta lo marcado, arma el mensaje con lo que falta y empieza de cero al cambiar de trámite', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideRouter([])] });
    const fixture = TestBed.createComponent(Documentos);
    const host = fixture.nativeElement as HTMLElement;
    await fixture.whenStable();
    const cuenta = () => host.querySelector('.cuenta')!.textContent!.trim();
    const mensaje = () => decodeURIComponent(host.querySelector<HTMLAnchorElement>('.pie .boton')!.href);

    const total = host.querySelectorAll('input').length;
    host.querySelector('input')!.click();
    await fixture.whenStable();
    expect(cuenta()).toBe(`1 de ${total} listos`);
    expect(mensaje()).toContain('Tengo dudas sobre');

    host.querySelectorAll<HTMLInputElement>('input:not(:checked)').forEach((i) => i.click());
    await fixture.whenStable();
    expect(mensaje()).toContain('quiero agendar');

    const selector = host.querySelector('select')!;
    selector.value = 'donaciones';
    selector.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    expect(cuenta()).toMatch(/^0 de/);
  });
});
