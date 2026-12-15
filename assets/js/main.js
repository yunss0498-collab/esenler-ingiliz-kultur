/* İngiliz Kültür Esenler — site betikleri */
(() => {
  'use strict';

  // ---- Ayarlar: tek yerden değiştirin ----
  const CONFIG = {
    // Form gönderimleri bu adrese e-posta olarak düşer (FormSubmit).
    // İlk gönderimden sonra esenleringilizkulturr@gmail.com adresine gelen onay e-postası bir kez onaylanmalı.
    formEndpoint: 'https://formsubmit.co/ajax/esenleringilizkulturr@gmail.com',
    whatsapp: '905454750444',
    phoneDisplay: '0545 475 04 44',
  };
  window.IK_CONFIG = CONFIG;

  const root = document.documentElement;
  root.classList.add('js');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isDesktop = () => window.matchMedia('(min-width: 992px)').matches;

  /* ---------- Yapışkan menü (ana sitedeki gibi 200px sonra) ---------- */
  const header = document.querySelector('[data-header]');
  const scrollUp = document.querySelector('[data-scroll-up]');
  const onScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('sticky', isDesktop() ? y > 200 : y > 40);
    if (scrollUp) scrollUp.classList.toggle('is-visible', y > 400);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------- Mega menü (sayfa genişliğinde) ---------- */
  const megaItems = [...document.querySelectorAll('.main-menu .has-mega')];
  const menuArea = document.querySelector('.header__menu-area');
  // Panel, menü alanının içinde durur; ekranın soluna kadar kaydırıp tam genişlik veriyoruz.
  const placeMega = () => {
    if (!menuArea) return;
    root.style.setProperty('--mega-left', `${menuArea.getBoundingClientRect().left}px`);
    root.style.setProperty('--mega-w', `${root.clientWidth}px`);
  };
  placeMega();
  window.addEventListener('resize', placeMega);
  window.addEventListener('load', placeMega);
  megaItems.forEach((li) => li.addEventListener('mouseenter', placeMega));
  megaItems.forEach((li) => {
    const panel = li.querySelector('.mega');
    const link = li.querySelector(':scope > a');
    // Panelde bir bağlantıya tıklanınca paneli kapat (fare üstünde kalsa bile)
    panel.addEventListener('click', (e) => {
      if (!e.target.closest('a')) return;
      panel.classList.add('is-suppressed');
      if (document.activeElement && panel.contains(document.activeElement)) document.activeElement.blur();
    });
    link.addEventListener('click', () => { panel.classList.add('is-suppressed'); link.blur(); });
    li.addEventListener('mouseleave', () => panel.classList.remove('is-suppressed'));
    li.addEventListener('focusin', (e) => { if (e.target === link) panel.classList.remove('is-suppressed'); });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openItem = megaItems.find((li) => li.contains(document.activeElement));
    if (openItem) {
      openItem.querySelector('.mega').classList.add('is-suppressed');
      openItem.querySelector(':scope > a').focus();
    } else if (side && side.classList.contains('info-open')) {
      closeSide();
    }
  });

  /* ---------- Mobil yan menü ---------- */
  const side = document.getElementById('side-info');
  const overlay = document.querySelector('.offcanvas-overlay');
  const opener = document.querySelector('[data-side-open]');
  function openSide() {
    if (!side) return;
    side.inert = false;
    side.classList.add('info-open');
    overlay && overlay.classList.add('overlay-open');
    opener && opener.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const close = side.querySelector('.side-info-close');
    setTimeout(() => close && close.focus(), 50);
  }
  function closeSide() {
    if (!side || !side.classList.contains('info-open')) return;
    side.classList.remove('info-open');
    overlay && overlay.classList.remove('overlay-open');
    opener && opener.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    side.inert = true;
    opener && opener.focus({ preventScroll: true });
  }
  if (side) {
    side.inert = true;
    opener && opener.addEventListener('click', openSide);
    document.querySelectorAll('[data-side-close]').forEach((el) => el.addEventListener('click', closeSide));
    side.addEventListener('click', (e) => { if (e.target.closest('a')) closeSide(); });
    side.querySelectorAll('.mobile-menu__toggle').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sub = btn.nextElementSibling;
        const open = btn.getAttribute('aria-expanded') !== 'true';
        btn.setAttribute('aria-expanded', String(open));
        sub.hidden = !open;
        btn.innerHTML = `<svg class="ico"><use href="#i-${open ? 'minus' : 'plus'}"/></svg>`;
      });
    });
    window.addEventListener('resize', () => { if (isDesktop()) closeSide(); });
  }

  /* ---------- Karşılama videosu ---------- */
  const video = document.querySelector('.hero__video');
  const toggle = document.querySelector('[data-video-toggle]');
  if (video && toggle) {
    const setIcon = () => {
      const paused = video.paused;
      toggle.innerHTML = `<svg class="ico"><use href="#i-${paused ? 'play' : 'pause'}"/></svg>`;
      toggle.setAttribute('aria-label', paused ? 'Videoyu oynat' : 'Videoyu durdur');
    };
    if (reduceMotion) { video.removeAttribute('autoplay'); video.pause(); }
    toggle.addEventListener('click', () => { video.paused ? video.play() : video.pause(); });
    video.addEventListener('play', setIcon);
    video.addEventListener('pause', setIcon);
    setIcon();
  }

  /* ---------- Kaydırıcılar (sınav kartları, Google yorumları) ---------- */
  // Her [data-slider] kendi bölümündeki önceki/sonraki düğmelerini kullanır; data-slider-interval ile hızı ayarlanır.
  document.querySelectorAll('[data-slider]').forEach((track) => {
    const scope = track.closest('[data-slider-scope]') || track.closest('section') || document;
    const behavior = reduceMotion ? 'auto' : 'smooth';
    const step = () => {
      const card = track.firstElementChild;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 30;
      return card ? card.getBoundingClientRect().width + gap : 400;
    };
    const go = (dir) => {
      const max = track.scrollWidth - track.clientWidth - 2;
      if (dir > 0 && track.scrollLeft >= max) track.scrollTo({ left: 0, behavior });
      else if (dir < 0 && track.scrollLeft <= 2) track.scrollTo({ left: track.scrollWidth, behavior });
      else track.scrollBy({ left: dir * step(), behavior });
    };
    scope.querySelector('[data-slider-prev]')?.addEventListener('click', () => go(-1));
    scope.querySelector('[data-slider-next]')?.addEventListener('click', () => go(1));
    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    });
    // ana sitedeki gibi kendiliğinden ilerler; fare üstündeyken ya da odaktayken durur
    if (!reduceMotion) {
      let hold = false;
      ['mouseenter', 'focusin', 'touchstart'].forEach((ev) => track.addEventListener(ev, () => { hold = true; }, { passive: true }));
      ['mouseleave', 'focusout'].forEach((ev) => track.addEventListener(ev, () => { hold = false; }));
      setInterval(() => {
        if (hold || document.hidden) return;
        const r = track.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        go(1);
      }, Number(track.dataset.sliderInterval) || 4000);
    }
  });

  /* ---------- Google yorumları kaydırıcısı: kendiliğinden döner, sonsuz döngü ---------- */
  // Kartlar iki yanına kopyalanır (… kopya | asıl | kopya …); sona gelince fark edilmeden asıl kartlara geri atlanır.
  // Fare kartların üstündeyken ya da bir yorum açıkken bekler, ayrılınca devam eder.
  document.querySelectorAll('[data-carousel]').forEach((root) => {
    const scope = root.closest('section') || document;
    const track = root.querySelector('.rcar__track');
    const dotsBox = root.querySelector('.rcar__dots');
    const slides = [...track.children];
    const n = slides.length;
    if (n < 2) return;
    const makeClone = (el) => {
      const c = el.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      c.inert = true;
      return c;
    };
    track.prepend(...slides.map(makeClone));
    track.append(...slides.map(makeClone));

    let index = n; // ilk asıl kart
    let busy = false;
    const step = () => {
      const card = track.children[0];
      return card.getBoundingClientRect().width + (parseFloat(getComputedStyle(track).columnGap) || 0);
    };
    const place = (animate) => {
      track.style.transition = animate ? '' : 'none';
      track.style.transform = `translate3d(${-index * step()}px, 0, 0)`;
      if (!animate) { void track.offsetWidth; track.style.transition = ''; }
      const active = ((index - n) % n + n) % n;
      dots.forEach((d, i) => { d.classList.toggle('is-active', i === active); d.setAttribute('aria-current', i === active ? 'true' : 'false'); });
      slides.forEach((s, i) => s.setAttribute('aria-label', `${i + 1} / ${n}`));
    };
    const go = (to) => {
      if (busy) return;
      index = to;
      busy = true;
      place(true);
      // geçiş süresi kapalıysa (hareketi azalt ayarı) transitionend gelmeyebilir
      clearTimeout(go.t);
      go.t = setTimeout(settle, 900);
    };
    const settle = () => {
      busy = false;
      if (index >= 2 * n) { index -= n; place(false); }
      else if (index < n) { index += n; place(false); }
    };
    track.addEventListener('transitionend', (e) => { if (e.target === track) { clearTimeout(go.t); settle(); } });

    const dots = slides.map((_, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'rcar__dot';
      b.setAttribute('aria-label', `${i + 1}. yorum`);
      b.addEventListener('click', () => { go(n + i); restart(); });
      dotsBox.append(b);
      return b;
    });
    scope.querySelector('[data-carousel-prev]')?.addEventListener('click', () => { go(index - 1); restart(); });
    scope.querySelector('[data-carousel-next]')?.addEventListener('click', () => { go(index + 1); restart(); });

    // parmakla / fareyle sürükleyerek kaydırma
    let startX = null;
    root.addEventListener('pointerdown', (e) => { startX = e.clientX; });
    root.addEventListener('pointerup', (e) => {
      if (startX === null) return;
      const dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); restart(); }
    });

    // kendiliğinden dönme
    const interval = Number(root.dataset.interval) || 4000;
    let hover = false;
    let timer = null;
    const tick = () => {
      if (hover || document.hidden || track.querySelector('.review.is-open')) return;
      go(index + 1);
    };
    const restart = () => { clearInterval(timer); timer = setInterval(tick, interval); };
    root.addEventListener('mouseenter', () => { hover = true; });
    root.addEventListener('mouseleave', () => { hover = false; });
    restart();

    // "Devamını oku": uzun yorumlarda görünür (kopyalarda da çalışır)
    const fit = () => track.querySelectorAll('.review').forEach((card) => {
      const text = card.querySelector('.review__text');
      const more = card.querySelector('.review__more');
      if (!text || !more || card.classList.contains('is-open')) return;
      more.hidden = text.scrollHeight <= text.clientHeight + 2;
    });
    track.addEventListener('click', (e) => {
      const btn = e.target.closest('.review__more');
      if (!btn) return;
      const open = btn.closest('.review').classList.toggle('is-open');
      btn.textContent = open ? 'Daha az göster' : 'Devamını oku';
      btn.setAttribute('aria-expanded', String(open));
    });

    place(false);
    fit();
    window.addEventListener('resize', () => { place(false); fit(); });
    document.fonts?.ready.then(() => { place(false); fit(); });
  });

  /* ---------- Bölüm girişleri (ana sitedeki fadeInUp) ---------- */
  const wowEls = [...document.querySelectorAll('[data-wow]')];
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -5% 0px', threshold: 0.05 });
    wowEls.forEach((el) => io.observe(el));
  } else {
    wowEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- SSS: aynı anda tek soru açık (eski tarayıcılar için) ---------- */
  const faqs = [...document.querySelectorAll('.faq__list details')];
  faqs.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* ---------- Menüde bulunulan sayfayı işaretle ---------- */
  const here = decodeURIComponent(location.pathname.split('/').pop()) || 'index.html';
  const pageOf = (a) => (a.getAttribute('href') || '').split('#')[0];
  ['.main-menu > ul > li', '.mobile-menu > ul > li'].forEach((sel) => {
    const items = [...document.querySelectorAll(sel)];
    const own = (li) => li.querySelector(':scope > a');
    // önce menü başlığının kendisi, yoksa alt menüsünde bu sayfa olan başlık (ör. SSS → Kurumsal)
    const hit = items.find((li) => own(li) && pageOf(own(li)) === here)
      || items.find((li) => [...li.querySelectorAll('ul a, .mega a')].some((a) => pageOf(a) === here));
    if (!hit) return;
    hit.classList.add('is-current');
    if (pageOf(own(hit)) === here) own(hit).setAttribute('aria-current', 'page');
  });

  /* ---------- "Bilgi Al" açılır formu ---------- */
  // data-lead taşıyan her bağlantı formu açar; data-course varsa eğitim seçimi doldurulur.
  // Tarayıcı <dialog> desteklemiyorsa bağlantı iletişim sayfasındaki forma gider.
  const modal = document.getElementById('lead-modal');
  const pickCourse = (select, value) => {
    if (!select || !value) return;
    const option = [...select.options].find((o) => o.value === value || o.text === value);
    if (option) select.value = option.value || option.text;
  };
  if (modal && typeof modal.showModal === 'function') {
    const modalForm = modal.querySelector('form');
    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-lead]');
      if (!link) return;
      e.preventDefault();
      pickCourse(modal.querySelector('[data-course-select]'), link.getAttribute('data-course'));
      const status = modalForm.querySelector('.form__status');
      if (status && status.classList.contains('is-success')) { status.className = 'form__status'; status.textContent = ''; }
      modal.showModal();
      document.body.style.overflow = 'hidden';
      const first = modalForm.querySelector('input:not([type="hidden"]):not(.hp)');
      if (first) setTimeout(() => first.focus(), 30);
    });
    modal.querySelector('[data-lead-close]')?.addEventListener('click', () => modal.close());
    // kutunun dışına (karartılmış alana) tıklayınca kapanır
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
    modal.addEventListener('close', () => { document.body.style.overflow = ''; });
  }

  /* ---------- "Sizi Arayalım" yan paneli (bilgi formu) ---------- */
  // Sağ kenardaki sekme paneli açar. <dialog> odağı panelin içinde tutar; Esc, kapat düğmesi ve
  // karartılmış alana tıklama paneli kapatır, odak sekmeye döner.
  const callme = document.getElementById('callme');
  const callmeTab = document.querySelector('[data-callme-open]');
  if (callme && callmeTab) {
    if (typeof callme.showModal !== 'function') {
      // <dialog> desteklemeyen eski tarayıcı: sekme iletişim sayfasındaki forma gider
      callmeTab.addEventListener('click', () => { location.href = 'iletisim.html#form'; });
    } else {
      const callmeForm = callme.querySelector('form');
      const openCallme = () => {
        const status = callmeForm.querySelector('.form__status');
        if (status && status.classList.contains('is-success')) { status.className = 'form__status'; status.textContent = ''; }
        if (callme.open) return;
        settleClosed();
        callme.showModal();
        callmeTab.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden';
        // ilk alan açılır liste: mobilde klavye kendiliğinden açılmasın
        const first = callmeForm.querySelector('select, input:not([type="hidden"]):not(.hp)');
        if (first) setTimeout(() => first.focus({ preventScroll: true }), 30);
      };
      // Kapanış sonrası durum tek yerde: hem animasyon bitince hem de tarayıcı paneli kendisi kapatınca çalışır.
      const settleClosed = () => {
        clearTimeout(closeTimer);
        callme.classList.remove('is-closing');
        callmeTab.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      };
      let closeTimer = null;
      const finishClose = () => {
        if (callme.open) callme.close();
        if (!callme.classList.contains('is-closing') && callmeTab.getAttribute('aria-expanded') === 'false') return;
        settleClosed();
        callmeTab.focus({ preventScroll: true });
      };
      const panel = callme.querySelector('.callme__panel');
      panel.addEventListener('animationend', (e) => { if (e.target === panel && callme.classList.contains('is-closing')) finishClose(); });
      const closeCallme = () => {
        if (!callme.open || callme.classList.contains('is-closing')) return;
        if (reduceMotion) { finishClose(); return; }
        callme.classList.add('is-closing');
        closeTimer = setTimeout(finishClose, 450); // animasyon olayı gelmezse yine kapansın
      };
      callmeTab.addEventListener('click', openCallme);
      callme.querySelectorAll('[data-callme-close]').forEach((b) => b.addEventListener('click', closeCallme));
      // Esc: kapanış animasyonuyla kapat
      callme.addEventListener('cancel', (e) => { e.preventDefault(); closeCallme(); });
      // panelin dışına (karartılmış alana) tıklayınca kapanır
      callme.addEventListener('click', (e) => { if (e.target === callme) closeCallme(); });
      callme.addEventListener('close', finishClose);
    }
  }

  /* ---------- Eğitimlerimiz listesi: üzerine gelinen programın görseli sağda ---------- */
  document.querySelectorAll('.plist').forEach((list) => {
    const rows = [...list.querySelectorAll('.prow')];
    const imgs = [...list.querySelectorAll('.plist__view img')];
    const activate = (i) => {
      rows.forEach((r, j) => r.classList.toggle('is-active', j === i));
      imgs.forEach((im, j) => im.classList.toggle('is-active', j === i));
    };
    rows.forEach((row, i) => {
      row.addEventListener('mouseenter', () => activate(i));
      row.addEventListener('focus', () => activate(i));
    });
    // görseller lazy; ilk geçişte boş kalmasın diye liste görününce hepsini yükle
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (!entries.some((en) => en.isIntersecting)) return;
        imgs.forEach((im) => { im.loading = 'eager'; });
        io.disconnect();
      }, { rootMargin: '200px' });
      io.observe(list);
    }
  });

  /* ---------- Formlar ---------- */
  const normalizePhone = (v) => v.replace(/[^\d]/g, '').replace(/^90(?=5\d{9}$)/, '').replace(/^(?=5\d{9}$)/, '0');
  const isPhone = (v) => /^0[2-5]\d{9}$/.test(normalizePhone(v));
  const isEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

  function formatPhoneInput(input) {
    input.addEventListener('blur', () => {
      const n = normalizePhone(input.value);
      if (/^0\d{10}$/.test(n)) input.value = `${n.slice(0, 4)} ${n.slice(4, 7)} ${n.slice(7, 9)} ${n.slice(9)}`;
    });
  }

  function setError(form, input, message) {
    const field = input.closest('.field');
    const err = form.querySelector(`#${input.id}-err`);
    if (field) field.classList.toggle('has-error', Boolean(message));
    if (err) err.textContent = message || '';
    input.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (err) input.setAttribute('aria-describedby', err.id);
  }

  function validate(form, opts = {}) {
    let first = null;
    const check = (input, message) => {
      if (!input) return;
      setError(form, input, message);
      if (message && !first) first = input;
    };
    const name = form.querySelector('[name="Ad Soyad"]');
    const phone = form.querySelector('[name="Telefon"]');
    const email = form.querySelector('[name="E-posta"]');
    const course = form.querySelector('[name="Eğitim"]');
    const kvkk = form.querySelector('[name="KVKK onayı"]');
    check(name, name && name.value.trim().length < 3 ? 'Lütfen adınızı ve soyadınızı yazın.' : '');
    check(phone, phone && !isPhone(phone.value) ? 'Lütfen geçerli bir telefon numarası yazın (05xx xxx xx xx).' : '');
    check(email, email && email.value.trim() && !isEmail(email.value.trim()) ? 'E-posta adresi geçerli görünmüyor.' : '');
    check(course, course && !course.value ? 'Lütfen bir eğitim seçin.' : '');
    check(kvkk, kvkk && !kvkk.checked ? 'Devam etmek için onay kutusunu işaretleyin.' : '');
    if (first && opts.focus !== false) first.focus();
    return !first;
  }

  function whatsappLink(data) {
    const lines = ['Merhaba, web sitenizden yazıyorum.'];
    Object.entries(data).forEach(([k, v]) => { if (v && !k.startsWith('_') && k !== 'KVKK onayı' && k !== 'Kaynak') lines.push(`${k}: ${v}`); });
    return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  async function submitForm(form) {
    const status = form.querySelector('.form__status');
    const button = form.querySelector('button[type="submit"]');
    const label = button.querySelector('[data-label]');
    const data = Object.fromEntries(new FormData(form).entries());
    if (data._honey) return; // bot
    delete data._honey;
    data._template = data._template || 'table';
    data._captcha = 'false';
    data.Sayfa = document.title;

    button.disabled = true;
    const original = label.textContent;
    label.textContent = 'Gönderiliyor…';
    status.className = 'form__status';
    status.textContent = '';

    try {
      const res = await fetch(CONFIG.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || String(json.success) === 'false') throw new Error(json.message || 'Gönderilemedi');
      const firstName = String(data['Ad Soyad'] || '').trim().split(/\s+/)[0];
      status.classList.add('is-success');
      status.innerHTML = `<strong>Teşekkürler${firstName ? ', ' + escapeHtml(firstName) : ''}!</strong> Talebiniz bize ulaştı. Çalışma saatlerimizde (her gün 09:00–22:00) sizi arayacağız.`;
      form.reset();
      form.querySelectorAll('[aria-invalid]').forEach((i) => i.removeAttribute('aria-invalid'));
      form.dispatchEvent(new CustomEvent('ik:sent', { detail: data }));
    } catch (err) {
      status.classList.add('is-error');
      status.innerHTML = `Formu şu an gönderemedik. Lütfen <a href="tel:+90${CONFIG.whatsapp.slice(2)}">${CONFIG.phoneDisplay}</a> numarasını arayın ya da <a href="${whatsappLink(data)}" target="_blank" rel="noopener">WhatsApp'tan yazın</a>.`;
    } finally {
      button.disabled = false;
      label.textContent = original;
    }
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  document.querySelectorAll('form[data-ajax], #lead-form').forEach((form) => {
    form.querySelectorAll('input[type="tel"]').forEach(formatPhoneInput);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (validate(form)) submitForm(form);
    });
    form.querySelectorAll('input, select').forEach((input) => {
      input.addEventListener('change', () => { if (input.getAttribute('aria-invalid') === 'true') validate(form, { focus: false }); });
    });
  });

  // Seviye tespit sayfası bu fonksiyonları kullanır
  window.IK_FORMS = { validate, submitForm };
})();
