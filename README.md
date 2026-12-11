# İngiliz Kültür Esenler — Web Sitesi

İngiliz Kültür Yabancı Dil Kursu Esenler şubesinin tanıtım sitesi. Saf HTML, CSS ve JavaScript.

## Düzenleme

- İçerik `src/pages/` (sayfalar) ve `src/partials/` (ortak parçalar) içinde düzenlenir.
- Ardından `node build.mjs` çalıştırılır; kökteki `.html` dosyalarını üretir. Kökteki `.html` dosyaları elle düzenlenmez.
- Stiller `assets/css/style.css`, davranışlar `assets/js/` içindedir.

## Yayın

GitHub Pages, `main` dalının kök klasöründen yayınlar. Değişiklikten sonra build alıp commit/push yeterlidir.
