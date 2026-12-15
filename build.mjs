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

// <!-- @faq-jsonld --> satırı, src/partials/faq.html'deki sorulardan üretilen FAQPage yapılandırılmış verisiyle değişir.
// Böylece arama motorlarına giden cevaplar sayfada görünen cevaplarla her zaman aynı kalır.
const faqJsonLd = () => {
  const text = (s) => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
  const items = [...read('src/partials/faq.html').matchAll(/<summary>([\s\S]*?)<\/summary>\s*<p>([\s\S]*?)<\/p>/g)]
    .map(([, q, a]) => ({ '@type': 'Question', name: text(q), acceptedAnswer: { '@type': 'Answer', text: text(a) } }));
  if (!items.length) throw new Error('faq.html: soru bulunamadı');
  const data = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: items };
  return `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
};

for (const file of readdirSync(new URL('src/pages/', root))) {
  if (!file.endsWith('.html')) continue;
  let html = expand(read(`src/pages/${file}`));
  html = html.replace('<!-- @faq-jsonld -->', faqJsonLd);
  html = html.replaceAll('{{year}}', String(new Date().getFullYear()));
  // CSS/JS bağlantılarına içerik özetini ekle: dosya değişince tarayıcı eski kopyayı kullanmaz
  html = html.replace(/"(assets\/(?:css|js)\/[\w.-]+\.(?:css|js))"/g, (_, p) => `"${p}?v=${version(p)}"`);
  const left = html.match(/\{\{\w+\}\}/);
  if (left) throw new Error(`${file}: doldurulmamış yer tutucu ${left[0]}`);
  writeFileSync(new URL(file, root), html);
  console.log('yazıldı:', file);
}
