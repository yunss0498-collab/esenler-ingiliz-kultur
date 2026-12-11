/* Seviye tespit sınavı — önce sınav türü seçilir:
   - Yetişkin: 20 soru, A1'den C1'e her seviyeden 4 soru
   - Çocuk (7–14 yaş): 12 soru, Pre A1 / A1 / A2 seviyelerinden 4'er soru
   Sorular ve seviye açıklamaları buradan düzenlenebilir. */
(() => {
  'use strict';
  const app = document.querySelector('[data-quiz]');
  if (!app) return;

  // l: seviye, q: soru metni ("___" boşluğu gösterir), o: seçenekler, a: doğru seçeneğin sırası (0'dan başlar)
  const TESTS = {
    adult: {
      label: 'Yetişkin sınavı',
      order: ['A1', 'A2', 'B1', 'B2', 'C1'],
      questions: [
        { l: 'A1', q: 'My sister ___ a teacher.', o: ['is', 'are', 'am', 'be'], a: 0 },
        { l: 'A1', q: '___ you like coffee?', o: ['Does', 'Do', 'Are', 'Is'], a: 1 },
        { l: 'A1', q: 'There ___ two books on the table.', o: ['is', 'be', 'are', 'am'], a: 2 },
        { l: 'A1', q: 'I usually get up ___ seven o\'clock.', o: ['in', 'on', 'to', 'at'], a: 3 },

        { l: 'A2', q: 'We ___ to the cinema last Saturday.', o: ['went', 'go', 'have gone', 'were go'], a: 0 },
        { l: 'A2', q: 'This bag is ___ than that one.', o: ['more heavy', 'heavier', 'heaviest', 'the heavier'], a: 1 },
        { l: 'A2', q: 'She can\'t answer the phone. She ___ a shower.', o: ['has', 'have', 'is having', 'had'], a: 2 },
        { l: 'A2', q: 'How ___ sugar do you want in your tea?', o: ['many', 'few', 'a lot', 'much'], a: 3 },

        { l: 'B1', q: 'If it rains tomorrow, we ___ at home.', o: ['will stay', 'would stay', 'stayed', 'are staying to'], a: 0 },
        { l: 'B1', q: 'I have lived in Esenler ___ 2015.', o: ['for', 'since', 'from', 'during'], a: 1 },
        { l: 'B1', q: 'The film was ___ boring that I fell asleep.', o: ['such', 'too', 'so', 'very'], a: 2 },
        { l: 'B1', q: 'You ___ wear a seatbelt in a car. It\'s the law.', o: ['might', 'could', 'would', 'must'], a: 3 },

        { l: 'B2', q: 'By the time we arrived, the train ___.', o: ['had already left', 'already left', 'has already left', 'was already leave'], a: 0 },
        { l: 'B2', q: 'I\'d rather you ___ smoke in here.', o: ['don\'t', 'didn\'t', 'won\'t', 'not'], a: 1 },
        { l: 'B2', q: 'The report ___ by the end of the week.', o: ['will finish', 'has finished', 'will have been finished', 'is finishing'], a: 2 },
        { l: 'B2', q: 'She denied ___ the money.', o: ['to take', 'take', 'to have take', 'taking'], a: 3 },

        { l: 'C1', q: 'Hardly ___ the meeting started when the fire alarm went off.', o: ['had', 'did', 'was', 'has'], a: 0 },
        { l: 'C1', q: 'Not until I read the letter ___ how serious the situation was.', o: ['I realised', 'did I realise', 'I did realise', 'had realised I'], a: 1 },
        { l: 'C1', q: 'The new policy has been met with ___ criticism from all sides.', o: ['wide-ranged', 'broadly', 'widespread', 'spreading'], a: 2 },
        { l: 'C1', q: 'Had I known about the traffic, I ___ earlier.', o: ['would leave', 'had left', 'will have left', 'would have left'], a: 3 },
      ],
      levels: {
        A1: { name: 'Başlangıç', text: 'İngilizceye sağlam bir temelle başlamak için harika bir noktadasınız. Temel kalıplar, günlük ifadeler ve kendinizi tanıtma ile başlayan Genel İngilizce A1 grubu size uygun.' },
        A2: { name: 'Temel kullanıcı', text: 'Basit cümleleri kurup günlük konuşmaları anlayabiliyorsunuz. A2 grubunda geçmiş ve gelecek zamanları pekiştirip konuşma pratiğine ağırlık verebilirsiniz.' },
        B1: { name: 'Orta seviye', text: 'Tanıdık konularda kendinizi ifade edebiliyorsunuz. B1–B2 gruplarında akıcılığınızı artırıp sınavlara ya da iş İngilizcesine geçiş yapabilirsiniz.' },
        B2: { name: 'İleri orta seviye', text: 'Karmaşık metinleri anlayıp akıcı konuşabiliyorsunuz. YDS, YÖKDİL, IELTS veya TOEFL hazırlığı ve ileri konuşma dersleri için uygun seviyedesiniz.' },
        C1: { name: 'İleri seviye', text: 'İngilizceyi akademik ve profesyonel ortamlarda rahatça kullanıyorsunuz. Sınav hazırlığı, Proficiency ve ana dili İngilizce eğitmenlerle birebir derslerle seviyenizi koruyup ileri taşıyabilirsiniz.' },
      },
    },
    kids: {
      label: 'Çocuk sınavı',
      order: ['Pre A1', 'A1', 'A2'],
      questions: [
        { l: 'Pre A1', q: 'This is ___ apple.', o: ['a', 'an', 'two', 'the two'], a: 1 },
        { l: 'Pre A1', q: 'I ___ eight years old.', o: ['is', 'are', 'am', 'be'], a: 2 },
        { l: 'Pre A1', q: '___ is your name? — My name is Elif.', o: ['What', 'Who', 'Where', 'How'], a: 0 },
        { l: 'Pre A1', q: 'Look! The cat is ___ the table.', o: ['at', 'under', 'to', 'of'], a: 1 },

        { l: 'A1', q: 'She ___ football every Saturday.', o: ['play', 'plays', 'playing', 'is play'], a: 1 },
        { l: 'A1', q: 'There aren\'t ___ apples in the box.', o: ['some', 'a', 'any', 'an'], a: 2 },
        { l: 'A1', q: 'My brother is ___ than me.', o: ['taller', 'tall', 'tallest', 'more tall'], a: 0 },
        { l: 'A1', q: 'Where ___ you yesterday?', o: ['was', 'are', 'is', 'were'], a: 3 },

        { l: 'A2', q: 'I have never ___ a horse.', o: ['ride', 'rode', 'ridden', 'riding'], a: 2 },
        { l: 'A2', q: 'We were playing in the park when it ___ to rain.', o: ['started', 'start', 'starts', 'was start'], a: 0 },
        { l: 'A2', q: 'This is the boy ___ won the race.', o: ['which', 'who', 'where', 'what'], a: 1 },
        { l: 'A2', q: 'You ___ run near the pool. It\'s dangerous!', o: ['can', 'must', 'mustn\'t', 'don\'t have'], a: 2 },
      ],
      levels: {
        'Pre A1': { name: 'Başlangıç', text: 'Çocuğunuz İngilizceye ilk adımlarını atıyor. Oyun, şarkı ve görsellerle ilerleyen başlangıç grubumuzda temel kelimeleri ve kalıpları eğlenerek öğrenir.' },
        A1: { name: 'Temel', text: 'Çocuğunuz basit cümleleri anlayıp kurabiliyor. Konuşmaya ağırlık veren A1 grubumuzda kelime dağarcığını genişletip kendini rahatça ifade etmeye başlar.' },
        A2: { name: 'Gelişen', text: 'Çocuğunuzun İngilizcesi yaşıtlarına göre iyi bir seviyede. A2 grubumuzda okuma, yazma ve konuşmayı pekiştirir; okul derslerinde ve LGS İngilizcesinde fark yaratır.' },
      },
    },
  };

  const $ = (s) => app.querySelector(s);
  const pick = $('[data-pick]');
  const stage = $('[data-stage]');
  const result = $('[data-result]');
  const qEl = $('[data-question]');
  const optsEl = $('[data-options]');
  const countEl = $('[data-count]');
  const typeEl = $('[data-type-label]');
  const hintEl = $('[data-level-hint]');
  const bar = $('[data-bar]');
  const prev = $('[data-prev]');
  const next = $('[data-next]');
  const nextLabel = next.querySelector('span');
  const nameInput = $('#r-name');

  let test = null;
  let index = 0;
  let answers = [];

  const escape = (s) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const smooth = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

  function show(step) {
    pick.hidden = step !== pick;
    stage.hidden = step !== stage;
    result.hidden = step !== result;
  }

  function start(type) {
    test = TESTS[type];
    index = 0;
    answers = new Array(test.questions.length).fill(null);
    typeEl.textContent = test.label;
    $('[data-field-type]').value = type === 'kids' ? 'Çocuk (7–14 yaş)' : 'Yetişkin';
    nameInput.placeholder = type === 'kids' ? 'Veli adı soyadı' : 'Adsoyad';
    show(stage);
    render();
    app.scrollIntoView({ behavior: smooth(), block: 'start' });
  }

  function render() {
    const list = test.questions;
    const item = list[index];
    countEl.textContent = `Soru ${index + 1} / ${list.length}`;
    hintEl.textContent = `${item.l} seviyesi`;
    bar.style.width = `${(index / list.length) * 100}%`;
    qEl.innerHTML = escape(item.q).replace('___', '<span class="blank" aria-label="boşluk"></span>');
    optsEl.innerHTML = item.o.map((text, i) => `
      <button class="quiz__opt" type="button" data-i="${i}" aria-pressed="${answers[index] === i}">
        <b aria-hidden="true">${'ABCD'[i]}</b><span>${escape(text)}</span>
      </button>`).join('');
    prev.textContent = index === 0 ? 'Sınav seçimine dön' : 'Önceki Soru';
    next.disabled = answers[index] === null;
    nextLabel.textContent = index === list.length - 1 ? 'Sonucu gör' : 'Sonraki';
  }

  app.querySelectorAll('[data-type]').forEach((btn) => btn.addEventListener('click', () => start(btn.dataset.type)));

  optsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.quiz__opt');
    if (!btn) return;
    answers[index] = Number(btn.dataset.i);
    optsEl.querySelectorAll('.quiz__opt').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    next.disabled = false;
    next.focus({ preventScroll: true });
  });

  // Klavye kısayolu: A–D veya 1–4 ile seçim, Enter ile ilerle
  document.addEventListener('keydown', (e) => {
    if (stage.hidden || e.target.closest('input, textarea, select')) return;
    const key = e.key.toUpperCase();
    const i = 'ABCD'.indexOf(key) >= 0 ? 'ABCD'.indexOf(key) : ['1', '2', '3', '4'].indexOf(key);
    if (i >= 0 && !e.ctrlKey && !e.metaKey && !e.altKey) {
      const btn = optsEl.querySelector(`[data-i="${i}"]`);
      if (btn) btn.click();
    }
  });

  prev.addEventListener('click', () => {
    if (index > 0) { index -= 1; render(); } else show(pick);
  });
  next.addEventListener('click', () => {
    if (answers[index] === null) return;
    if (index < test.questions.length - 1) { index += 1; render(); } else showResult();
  });

  function showResult() {
    const { order, questions, levels } = test;
    const perLevel = Object.fromEntries(order.map((l) => [l, 0]));
    const perLevelTotal = Object.fromEntries(order.map((l) => [l, questions.filter((q) => q.l === l).length]));
    let correct = 0;
    questions.forEach((item, i) => { if (answers[i] === item.a) { correct += 1; perLevel[item.l] += 1; } });

    // Seviye: toplam doğruya göre, her 4 doğru bir üst seviye (yetişkin: 0–4 A1 … 17–20 C1; çocuk: 0–4 Pre A1, 5–8 A1, 9–12 A2)
    const level = order[Math.min(order.length - 1, Math.max(0, Math.ceil(correct / 4) - 1))];
    const info = levels[level];

    $('[data-score]').textContent = `${correct} / ${questions.length} doğru`;
    $('[data-level]').textContent = level;
    $('[data-level-name]').textContent = info.name;
    $('[data-level-text]').textContent = info.text;
    $('[data-bars]').innerHTML = order.map((l) => `
      <li><span>${l}</span><span class="result__track"><span class="result__fill" style="width:${(perLevel[l] / perLevelTotal[l]) * 100}%;display:block"></span></span><span>${perLevel[l]} / ${perLevelTotal[l]}</span></li>`).join('');
    $('[data-field-level]').value = `${level} (${info.name})`;
    $('[data-field-score]').value = `${correct} / ${questions.length}`;

    bar.style.width = '100%';
    show(result);
    result.scrollIntoView({ behavior: smooth(), block: 'start' });
  }

  $('[data-restart]').addEventListener('click', () => {
    show(pick);
    app.scrollIntoView({ block: 'start' });
  });

  show(pick);
})();
