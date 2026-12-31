import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { PanelAccesibilidad } from './panel-accesibilidad';

describe('PanelAccesibilidad', () => {
  const html = document.documentElement;
  const crear = async () => {
    const fixture = TestBed.createComponent(PanelAccesibilidad);
    await fixture.whenStable();
    return { fixture, host: fixture.nativeElement as HTMLElement };
  };
  const configurar = () =>
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection(), provideRouter([])] });

  beforeEach(() => localStorage.removeItem('n32-accesibilidad'));
  afterEach(() => {
    localStorage.removeItem('n32-accesibilidad');
    html.removeAttribute('data-contraste');
    html.style.fontSize = '';
  });

  it('aplica los ajustes, los recuerda en la siguiente visita y los restablece', async () => {
    configurar();
    const primera = await crear();
    primera.host.querySelector<HTMLElement>('.mayor')!.click();
    primera.host.querySelector<HTMLElement>('.opcion')!.click();
    await primera.fixture.whenStable();
    expect(html.style.fontSize).toBe('110%');
    expect(html.hasAttribute('data-contraste')).toBeTrue();

    TestBed.resetTestingModule();
    configurar();
    html.style.fontSize = '';
    const segunda = await crear();
    expect(html.style.fontSize).toBe('110%');
    segunda.host.querySelector<HTMLElement>('.restablecer')!.click();
    await segunda.fixture.whenStable();
    expect(html.style.fontSize).toBe('');
    expect(html.hasAttribute('data-contraste')).toBeFalse();
  });
});
