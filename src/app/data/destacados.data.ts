export interface Destacado {
  nombre: string;
  texto: string;
  dibujo: string;
  /** Página del trámite; sin slug, abre WhatsApp */
  slug?: string;
}

export const DESTACADOS: Destacado[] = [
  { nombre: 'Testamento en minutos', texto: 'Decide quién recibirá tus bienes y ahórrale trámites a tu familia.', dibujo: 'testamento', slug: 'testamentos' },
  { nombre: 'Poderes notariales', texto: 'Autoriza a alguien de confianza para que actúe en tu nombre.', dibujo: 'poder', slug: 'poderes-notariales' },
  { nombre: 'Acta constitutiva', texto: 'Dale vida legal a tu empresa, con reglas claras entre socios.', dibujo: 'mercantil', slug: 'constitucion-de-sociedades' },
  { nombre: 'Fe de hechos', texto: 'Deja constancia legal de lo que ocurre en un lugar y momento.', dibujo: 'hechos', slug: 'fe-de-hechos' },
  { nombre: 'Disolución o liquidación', texto: 'Cierra una sociedad de forma ordenada y conforme a la ley.', dibujo: 'disolucion' },
  { nombre: 'Envíanos un WhatsApp', texto: 'Cuéntanos tu caso y te decimos qué documentos preparar.', dibujo: 'mensaje' },
];
