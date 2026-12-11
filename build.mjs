// Sayfaları src/ klasöründen derler: ortak parçalar (header, footer, form, eğitim listesi…) tek yerden yönetilir.
// Kullanım: node build.mjs  → kök dizindeki .html dosyalarını yeniden üretir.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const root = new URL('.', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const version = (p) => createHash('sha1').update(readFileSync(new URL(p, root))).digest('hex').slice(0, 8);

// <!-- @include ad --> satırlarını src/partials/ad.html ile değiştirir; parçaların içindeki include'lar da açılır.
const expand = (html, depth = 0) => {
  if (depth > 5) throw new Error('include zinciri çok derin');
  return html.replace(/<!-- @include ([\w-]+) -->/g, (_, name) => expand(read(`src/partials/${name}.html`), depth + 1));
};

for (const file of readdirSync(new URL('src/pages/', root))) {
  if (!file.endsWith('.html')) continue;
  let html = expand(read(`src/pages/${file}`));
  html = html.replaceAll('{{year}}', String(new Date().getFullYear()));
  // CSS/JS bağlantılarına içerik özetini ekle: dosya değişince tarayıcı eski kopyayı kullanmaz
  html = html.replace(/"(assets\/(?:css|js)\/[\w.-]+\.(?:css|js))"/g, (_, p) => `"${p}?v=${version(p)}"`);
  const left = html.match(/\{\{\w+\}\}/);
  if (left) throw new Error(`${file}: doldurulmamış yer tutucu ${left[0]}`);
  writeFileSync(new URL(file, root), html);
  console.log('yazıldı:', file);
}
