import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { WhatsappButton } from './whatsapp-button';

describe('WhatsappButton', () => {
  let component: WhatsappButton;
  let fixture: ComponentFixture<WhatsappButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WhatsappButton],
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    })
    .compileComponents();

    fixture = TestBed.createComponent(WhatsappButton);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
