// Ajustes y revisión para GitHub Pages después de compilar.
import { copyFileSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = join(import.meta.dirname, '../dist/Notaria32');
const salida = join(dist, 'browser');

// 1. Página 404 a partir de la versión vacía de la app, para que no aparezca un instante el inicio.
copyFileSync(join(salida, 'index.csr.html'), join(salida, '404.html'));

// 2. Sitemap con todas las páginas generadas: nunca se queda atrás.
const { routes } = JSON.parse(readFileSync(join(dist, 'prerendered-routes.json'), 'utf8'));
const urls = Object.keys(routes)
  .filter((ruta) => ruta !== '/home')
  .sort()
  .map((ruta) => `  <url><loc>https://notaria32ags.com.mx${ruta === '/' ? '/' : ruta + '/'}</loc></url>`);
writeFileSync(
  join(salida, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
);
console.log(`Sitemap: ${urls.length} páginas`);

// 3. Toda animación debe tener su @keyframes; si no, se queda quieta sin avisar.
const archivos = readdirSync(salida).filter((f) => /\.(js|css)$/.test(f));
const estilos = archivos.map((f) => readFileSync(join(salida, f), 'utf8'));
const definidas = (texto) => [...texto.matchAll(/@keyframes ([^\s{]+)/g)].map((m) => m[1]);
const globales = estilos.filter((_, i) => archivos[i].endsWith('.css')).flatMap(definidas);
const rotas = estilos.flatMap((texto) => {
  const nombres = [...definidas(texto), ...globales];
  return [...texto.matchAll(/[;{\s]animation:\s*([^;}]+)/g)]
    .map((m) => m[1])
    .filter((valor) => !valor.startsWith('none') && !nombres.some((n) => valor.split(/\s+/).includes(n)));
});
if (rotas.length) {
  console.error('Animaciones sin @keyframes (pásalos a src/styles.css):', rotas);
  process.exit(1);
}
