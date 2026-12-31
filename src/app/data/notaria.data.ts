/** Datos de la notaría en un solo lugar: si cambia un teléfono, se cambia aquí. */
const WHATSAPP = '449 173 8984';
const TELEFONO = '449 918 0727';

export const NOTARIA = {
  direccion: 'Av. Adolfo López Mateos Ote. 1001, Segundo Piso, Torre A, Despacho 212, Plaza Kristal, 20250 Aguascalientes, México.',
  telefono: TELEFONO,
  telefonoUrl: 'tel:+52' + TELEFONO.replaceAll(' ', ''),
  whatsapp: WHATSAPP,
  whatsappBase: 'https://wa.me/52' + WHATSAPP.replaceAll(' ', ''),
  correo: 'notaria32ags@hotmail.com',
  facebookUrl: 'https://www.facebook.com/Notaria32Ags/?locale=es_LA',
  instagramUrl: 'https://www.instagram.com/notaria32ags/',
  /** Ficha de la notaría en Google, donde se dejan las opiniones */
  opinionesUrl: 'https://share.google/3Ky5EGzxxyejdFYM8',
  cedulasUrl: 'https://cedulaprofesional.sep.gob.mx/',
  wazeUrl: 'https://waze.com/ul?q=' + encodeURIComponent('Av. Adolfo López Mateos Ote. 1001, Aguascalientes') + '&navigate=yes',
  comoLlegarUrl:
    'https://www.google.com/maps/search/?api=1&query=' +
    encodeURIComponent('Av. Adolfo López Mateos Ote. 1001, San Luis, 20250 Aguascalientes, Ags.'),
} as const;

/** Enlace a WhatsApp; con `mensaje`, la conversación se abre ya escrita. */
export function whatsappUrl(mensaje?: string): string {
  return NOTARIA.whatsappBase + (mensaje ? `?text=${encodeURIComponent(mensaje)}` : '');
}
