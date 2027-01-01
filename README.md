# Notaría 32 | Edición 2027

Sitio institucional de la Notaría Pública 32 de Aguascalientes: servicios, horario, ubicación, contacto y blog.

Desarrollado por [Softnext](https://www.softnext.tech/) © 2027.

## Uso

Requiere Node.js 20.19 o 22.12 en adelante (versiones LTS).

```bash
npm ci
npm start        # http://localhost:4200
npm test         # pruebas con Karma y Chrome
npm run build    # producción, en dist/Notaria32/browser
npm run deploy   # compila y publica en GitHub Pages
```

Publica siempre con `npm run deploy`. Al compilar se genera el HTML de cada página, con su propia vista previa para WhatsApp y su información para Google.

## Dónde cambiar cada cosa

| Qué | Archivo |
| --- | --- |
| Teléfono, WhatsApp, correo, dirección y redes | `src/app/data/notaria.data.ts` |
| Horario | `src/app/data/horario.data.ts` |
| Servicios y documentos | `src/app/data/servicios.data.ts` |
| Páginas de cada trámite | `src/app/data/tramites.data.ts` |
| Lista "Prepara tus documentos" | usa los documentos de `tramites.data.ts` |
| Preguntas frecuentes | `src/app/data/preguntas.data.ts` |
| Respuestas del asistente | `src/app/data/asistente.ts` (también usa las preguntas y los servicios) |
| Imagen al compartir | `public/images/compartir-2027.jpg` (1200 × 630) |
| Artículos del blog | `src/app/data/articulos.data.ts` |
| Trámites destacados | `src/app/data/destacados.data.ts` (dibujos en `components/dibujo/dibujo.ts`) |
| Colores, tipografía y botones | `src/styles.css` |

- El teléfono, la dirección y el horario también están en `src/index.html` (datos para Google).
- El sitemap se genera solo al compilar, con todas las páginas.
- El asistente funciona dentro del navegador: no usa servicios externos ni guarda lo que se escribe.
- Las preguntas con contenido legal deben revisarse si cambia el Código Civil de Aguascalientes.

## Identidad visual

Paleta azul y tipografía Poppins del sitio original. El favicon es el logotipo de la oficina. Los iconos son de Boxicons (licencia MIT).
- El formulario de contacto abre WhatsApp con el mensaje escrito; el sitio no guarda ni envía datos.
- Las opciones de accesibilidad están en `src/app/core/accesibilidad.ts` y se guardan solo en el navegador de cada persona.
