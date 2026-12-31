import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Firma } from './firma';

describe('Firma', () => {
  it('al terminar la animación, las letras quedan completas y la pluma en su lugar', async () => {
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
    const fixture = TestBed.createComponent(Firma);
    const host = fixture.nativeElement as HTMLElement;
    document.body.append(host);
    await fixture.whenStable();

    host.getAnimations({ subtree: true })
      .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
      .forEach((a) => a.finish());

    expect(getComputedStyle(host.querySelector('.letras')!).clipPath).toMatch(/^(none|inset\((0(px|%)? ?)+\))$/);
    expect(getComputedStyle(host.querySelector('.pluma')!).transform).toMatch(/^(none|matrix\(1, 0, 0, 1, 0, 0\))$/);
  });
});
