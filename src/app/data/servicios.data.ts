export interface Servicio {
  nombre: string;
  descripcion: string;
  /** Si tiene página propia en /servicios/:slug */
  slug?: string;
}

export interface AreaServicio {
  id: string;
  categoria: string;
  resumen: string;
  items: Servicio[];
  documentos: string[];
}

export const AREAS: AreaServicio[] = [
  {
    id: 'inmobiliario',
    categoria: 'Derecho Inmobiliario',
    resumen: 'Para comprar, vender, donar o dividir una propiedad con certeza jurídica.',
    items: [
      { nombre: 'Compra-venta de inmuebles', slug: 'compraventa-de-inmuebles', descripcion: 'Revisión de la propiedad, escritura y trámite de inscripción en el Registro Público.' },
      { nombre: 'Traspasos', descripcion: 'Formalización del cambio de titular y de las obligaciones que lo acompañan.' },
      { nombre: 'Donaciones', slug: 'donaciones', descripcion: 'Transmisión gratuita de un bien, por ejemplo, de padres a hijos.' },
      { nombre: 'Constitución de régimen de condominio', descripcion: 'División legal de un inmueble en unidades privadas y áreas comunes.' },
      { nombre: 'Usufructo y nuda propiedad', slug: 'donaciones', descripcion: 'Una persona usa y disfruta el bien; otra conserva la propiedad.' },
    ],
    documentos: ['Identificación oficial y CURP', 'Comprobante de domicilio', 'Escritura de la propiedad', 'Predial y agua al corriente'],
  },
  {
    id: 'personal',
    categoria: 'Actos Personales y Familiares',
    resumen: 'Para dejar en orden tu patrimonio y decidir quién actúa en tu nombre.',
    items: [
      { nombre: 'Testamentos', slug: 'testamentos', descripcion: 'Tu voluntad por escrito y con validez legal, para proteger a tu familia.' },
      { nombre: 'Poderes notariales', slug: 'poderes-notariales', descripcion: 'Autorizas a una persona de confianza para que te represente.' },
      { nombre: 'Capitulaciones matrimoniales', descripcion: 'Acuerdo de la pareja sobre cómo se administran sus bienes.' },
      { nombre: 'Revocación de poderes', slug: 'poderes-notariales', descripcion: 'Dejas sin efecto un poder que otorgaste antes.' },
    ],
    documentos: ['Identificación oficial y CURP', 'Comprobante de domicilio', 'Nombre completo de las personas que intervienen', 'Acta de matrimonio, si aplica'],
  },
  {
    id: 'mercantil',
    categoria: 'Actos Mercantiles y Empresariales',
    resumen: 'Para constituir tu empresa y formalizar sus decisiones.',
    items: [
      { nombre: 'Constitución de sociedades', slug: 'constitucion-de-sociedades', descripcion: 'Acta constitutiva con los estatutos, socios y administración de tu empresa.' },
      { nombre: 'Actas de asamblea', slug: 'actas-de-asamblea', descripcion: 'Formalización de los acuerdos que toman los socios.' },
      { nombre: 'Protocolización de contratos', descripcion: 'Tu contrato queda incorporado al protocolo de la notaría.' },
      { nombre: 'Poderes mercantiles', descripcion: 'Facultades para quienes representan a la empresa.' },
    ],
    documentos: ['Identificación oficial de socios o representantes', 'Constancia de situación fiscal', 'Acta constitutiva, si la empresa ya existe', 'Libro o acta de asamblea, si aplica'],
  },
  {
    id: 'otros',
    categoria: 'Otros servicios notariales',
    resumen: 'Para dar certeza a documentos, firmas y hechos.',
    items: [
      { nombre: 'Certificación de documentos', slug: 'certificacion-de-documentos', descripcion: 'Copias certificadas que coinciden con el original que presentas.' },
      { nombre: 'Fe de hechos', slug: 'fe-de-hechos', descripcion: 'Constancia notarial de lo que la notaria observa en el lugar.' },
      { nombre: 'Ratificación de firmas', slug: 'ratificacion-de-firmas', descripcion: 'Confirmas ante notario que la firma de un documento es tuya.' },
      { nombre: 'Asesoría legal', descripcion: 'Orientación para saber qué trámite necesitas y cómo prepararlo.' },
    ],
    documentos: ['Identificación oficial', 'Documento original que quieres certificar o ratificar', 'Copias del documento, si ya las tienes'],
  },
];
