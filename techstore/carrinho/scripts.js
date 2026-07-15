/* =====================================================
   data.js — Dados mock da TechBuild Store
   ===================================================== */
const TECHBUILD = {
  searchSuggestions: [
    'RTX 4090 Gaming','iPhone 16 Pro Max','PlayStation 5 Pro',
    'MacBook Pro M4','Sony WH-1000XM6','iPad Pro M4',
    'Samsung 4K OLED','Ryzen 9 9950X','DJI Mini 4 Pro','Xbox Series X',
    'Monitor Ultrawide','SSD NVMe 2TB','Headset Gamer','Webcam 4K',
    'Teclado Mecânico','Cadeira Gamer','Placa-mãe Z790',
  ],

  slides: [
    { tag:'⚡ Oferta Relâmpago', title:'RTX 4090<br>Ultimate Gaming', old:'R$ 12.999', price:'R$ 9.749<small>,99</small>', emoji:'🖥️', bg:['#1e3a8a','#2563EB'] },
    { tag:'📱 Novo Lançamento',  title:'iPhone 16<br>Pro Max',        old:'R$ 9.499',  price:'R$ 7.299<small>,99</small>', emoji:'📱', bg:['#064e3b','#059669'] },
    { tag:'🎮 Gamer Zone',       title:'PlayStation<br>5 Pro',        old:'R$ 5.999',  price:'R$ 4.299<small>,99</small>', emoji:'🎮', bg:['#581c87','#7c3aed'] },
    { tag:'🚁 Tech Premium',     title:'DJI Mavic<br>Pro 4K',        old:'R$ 8.499',  price:'R$ 5.999<small>,99</small>', emoji:'🚁', bg:['#7c2d12','#ea580c'] },
    { tag:'🎧 Áudio Premium',    title:'Sony WH<br>1000XM6',         old:'R$ 2.999',  price:'R$ 1.899<small>,99</small>', emoji:'🎧', bg:['#0c4a6e','#0284c7'] },
  ],

  translations: {
    pt: { buy:'🛒 Comprar', added:'✅ Adicionado!', toastCart:'Produto adicionado ao carrinho!', toastFav:'Adicionado aos favoritos!', toastNews:'Obrigado! Você receberá nossas melhores ofertas.' },
    en: { buy:'🛒 Buy',     added:'✅ Added!',       toastCart:'Product added to cart!',          toastFav:'Added to favorites!',          toastNews:'Thanks! You will receive our best deals.'           },
    es: { buy:'🛒 Comprar', added:'✅ ¡Agregado!',  toastCart:'¡Producto agregado al carrito!',  toastFav:'¡Agregado a favoritos!',        toastNews:'¡Gracias! Recibirás nuestras mejores ofertas.'      },
  },
};

// Idioma atual
let currentLang = document.documentElement.lang.substring(0, 2) || 'pt';
function t(key) { return (TECHBUILD.translations[currentLang] || TECHBUILD.translations.pt)[key]; }
/* =====================================================
   main.js — Inicialização geral e utilitários globais
   ===================================================== */

/* ── Toast ── */
let toastTimer;
function showToast(msg, duration = 2800) {
  const el = document.getElementById('toast');
  if (!el) return;
  clearTimeout(toastTimer);
  el.textContent = msg;
  el.classList.add('show');
  toastTimer = setTimeout(() => el.classList.remove('show'), duration);
}

/* ── Lazy loading nativo para imagens futuras ── */
document.querySelectorAll('img[data-src]').forEach(img => {
  img.setAttribute('loading', 'lazy');
  img.src = img.dataset.src;
});

/* ── Smooth scroll em âncoras ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ── Hover nos cat-cards via teclado ── */
document.querySelectorAll('.cat-card, .gamer-card').forEach(el => {
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') el.click();
  });
});

console.info('%c🔧 TechBuild Store v1.0 — Iniciado com sucesso!', 'color:#2563EB;font-weight:bold;font-size:14px');
/* =====================================================
   theme.js — Alternância de tema claro / escuro
   ===================================================== */
(function () {
  const btn  = document.getElementById('themeBtn');
  const body = document.body;
  const KEY  = 'tb_theme';

  function applyTheme(dark) {
    body.classList.toggle('dark',  dark);
    body.classList.toggle('light', !dark);
    if (btn) btn.textContent = dark ? '☀️' : '🌙';
    localStorage.setItem(KEY, dark ? 'dark' : 'light');
  }

  // Restaura preferência salva
  const saved = localStorage.getItem(KEY);
  if (saved) {
    applyTheme(saved === 'dark');
  } else {
    // Respeita preferência do sistema
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark);
  }

  if (btn) {
    btn.addEventListener('click', () => {
      applyTheme(!body.classList.contains('dark'));
    });
  }
})();
/* =====================================================
   header.js — Header fixo, menu mobile, idioma
   ===================================================== */
(function () {
  const header  = document.getElementById('siteHeader');
  const ham     = document.getElementById('hamburger');
  const mobMenu = document.getElementById('mobileMenu');
  const langSel = document.getElementById('langSel');
  const langMob = document.getElementById('langSelMob');

  /* ── Scroll shadow ── */
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 20);
  }, { passive: true });

  /* ── Hamburger ── */
  function toggleMenu(force) {
    const open = force !== undefined ? force : !mobMenu.classList.contains('open');
    ham.classList.toggle('open', open);
    mobMenu.classList.toggle('open', open);
    ham.setAttribute('aria-expanded', String(open));
    mobMenu.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  ham?.addEventListener('click', () => toggleMenu());

  // Fecha ao clicar fora
  document.addEventListener('click', (e) => {
    if (mobMenu?.classList.contains('open') &&
        !mobMenu.contains(e.target) &&
        !ham.contains(e.target)) {
      toggleMenu(false);
    }
  });

  // Fecha ao pressionar Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobMenu?.classList.contains('open')) toggleMenu(false);
  });

  /* ── Idioma ── */
  function changeLang(lang) {
    currentLang = lang;
    const url = new URL(window.location.href);
    url.searchParams.set('lang', lang);
    // Em SPA puro, apenas atualiza variável; em produção com PHP redirecionaria
    if (langSel) langSel.value = lang;
    if (langMob) langMob.value = lang;
  }

  langSel?.addEventListener('change', (e) => changeLang(e.target.value));
  langMob?.addEventListener('change', (e) => changeLang(e.target.value));

  // Expõe globalmente para o select inline do HTML
  window.changeLang = changeLang;
})();
/* =====================================================
   hero.js — Slideshow principal com autoplay e swipe
   ===================================================== */
(function () {
  const track  = document.getElementById('heroTrack');
  const dotsC  = document.getElementById('heroDots');
  const btnPrev = document.getElementById('heroPrev');
  const btnNext = document.getElementById('heroNext');
  if (!track) return;

  const slides = track.querySelectorAll('.slide');
  const total  = slides.length;
  let cur = 0, timer, touchX = 0, dragging = false;

  /* ── Dots ── */
  const dots = [];
  slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'dot' + (i === 0 ? ' active' : '');
    d.setAttribute('role', 'tab');
    d.setAttribute('aria-label', `Slide ${i + 1}`);
    d.addEventListener('click', () => go(i));
    dotsC.appendChild(d);
    dots.push(d);
  });

  /* ── Navegação ── */
  function go(n) {
    cur = ((n % total) + total) % total;
    track.style.transform = `translateX(-${cur * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === cur));
    restartTimer();
  }

  function next() { go(cur + 1); }
  function prev() { go(cur - 1); }

  btnPrev?.addEventListener('click', prev);
  btnNext?.addEventListener('click', next);

  /* ── Autoplay ── */
  function startTimer()   { timer = setInterval(next, 4500); }
  function restartTimer() { clearInterval(timer); startTimer(); }

  startTimer();

  const hero = document.getElementById('hero');
  hero?.addEventListener('mouseenter', () => clearInterval(timer));
  hero?.addEventListener('mouseleave', startTimer);

  /* ── Swipe (touch) ── */
  hero?.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; dragging = true; }, { passive: true });
  hero?.addEventListener('touchend',   e => {
    if (!dragging) return; dragging = false;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 48) dx < 0 ? next() : prev();
  }, { passive: true });

  /* ── Teclado ── */
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft')  prev();
    if (e.key === 'ArrowRight') next();
  });
})();
/* =====================================================
   search.js — Busca com autocomplete
   ===================================================== */
(function () {
  const input = document.getElementById('searchInput');
  const box   = document.getElementById('searchSuggestions');
  if (!input || !box) return;

  let focusIndex = -1;

  function renderSuggestions(query) {
    const q = query.trim().toLowerCase();
    if (!q) { close(); return; }

    const matches = TECHBUILD.searchSuggestions
      .filter(s => s.toLowerCase().includes(q))
      .slice(0, 6);

    if (!matches.length) { close(); return; }

    box.innerHTML = matches.map((s, i) =>
      `<div class="sug-item" role="option" tabindex="-1" data-index="${i}">
         <span class="sug-item-icon">🔍</span>${highlight(s, q)}
       </div>`
    ).join('');

    box.classList.add('open');
    focusIndex = -1;

    box.querySelectorAll('.sug-item').forEach(el => {
      el.addEventListener('mousedown', () => selectItem(el.textContent.trim().slice(1)));
    });
  }

  function highlight(str, q) {
    const re = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    return str.replace(re, '<strong>$1</strong>');
  }

  function selectItem(val) {
    input.value = val;
    close();
    input.dispatchEvent(new Event('search'));
  }

  function close() { box.classList.remove('open'); focusIndex = -1; }

  input.addEventListener('input',  () => renderSuggestions(input.value));
  input.addEventListener('focus',  () => { if (input.value) renderSuggestions(input.value); });
  input.addEventListener('blur',   () => setTimeout(close, 160));

  // Navegação por teclado
  input.addEventListener('keydown', (e) => {
    const items = box.querySelectorAll('.sug-item');
    if (!items.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); focusIndex = Math.min(focusIndex + 1, items.length - 1); items[focusIndex]?.focus(); }
    if (e.key === 'ArrowUp')   { e.preventDefault(); focusIndex = Math.max(focusIndex - 1, -1); focusIndex >= 0 ? items[focusIndex]?.focus() : input.focus(); }
    if (e.key === 'Escape')    close();
    if (e.key === 'Enter' && focusIndex >= 0) selectItem(items[focusIndex].textContent.trim().slice(1));
  });
})();
/* =====================================================
   timer.js — Contador regressivo das Ofertas Relâmpago
   ===================================================== */
(function () {
  const elH = document.getElementById('tH');
  const elM = document.getElementById('tM');
  const elS = document.getElementById('tS');
  if (!elH || !elM || !elS) return;

  const KEY = 'tb_flash_end';
  const DURATION = 2 * 3600 + 47 * 60 + 33; // segundos

  // Persiste o fim do timer para não reiniciar ao recarregar
  let endTime = parseInt(localStorage.getItem(KEY) || '0', 10);
  if (!endTime || endTime < Date.now()) {
    endTime = Date.now() + DURATION * 1000;
    localStorage.setItem(KEY, endTime);
  }

  function pad(n) { return String(Math.max(0, n)).padStart(2, '0'); }

  function tick() {
    const diff = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
    const h = Math.floor(diff / 3600);
    const m = Math.floor((diff % 3600) / 60);
    const s = diff % 60;
    elH.textContent = pad(h);
    elM.textContent = pad(m);
    elS.textContent = pad(s);
    if (diff <= 0) clearInterval(interval);
  }

  tick();
  const interval = setInterval(tick, 1000);
})();
/* =====================================================
   flash.js — Animação especial das Ofertas Relâmpago
   ===================================================== */
(function () {
  const flashBox = document.getElementById('flashBox');
  const overlay  = document.getElementById('flashOverlay');
  const bolt     = document.getElementById('lightningBolt');
  if (!flashBox) return;

  let busy = false;

  flashBox.addEventListener('click', (e) => {
    // Não dispara ao clicar em botões internos
    if (e.target.closest('.btn-buy') || e.target.closest('.prod-fav')) return;
    if (busy) return;
    busy = true;

    // 1) Overlay + raio
    overlay.classList.add('run');
    bolt.classList.add('run');
    flashBox.classList.add('shake');

    // 2) Esconde os cards imediatamente
    const cards = flashBox.querySelectorAll('.prod-card');
    cards.forEach(c => { c.style.opacity = '0'; c.style.transform = 'translateY(28px)'; });

    // 3) Reaparecem em cascata
    cards.forEach((c, i) => {
      setTimeout(() => {
        c.style.transition = 'opacity .42s ease, transform .42s ease';
        c.style.opacity    = '1';
        c.style.transform  = 'translateY(0)';
      }, 580 + i * 110);
    });

    // 4) Limpa
    setTimeout(() => {
      overlay.classList.remove('run');
      bolt.classList.remove('run');
      flashBox.classList.remove('shake');
      cards.forEach(c => { c.style.transition = ''; });
      busy = false;
    }, 1250);
  });
})();
/* =====================================================
   cart.js — Carrinho e animação "voar para o carrinho"
   ===================================================== */
(function () {
  const cartCountEl = document.getElementById('cartCount');
  const cartBtn     = document.getElementById('cartBtn');
  const flyEl       = document.getElementById('cartFly');
  let count = parseInt(localStorage.getItem('tb_cart') || '0', 10);

  function updateBadge() {
    if (!cartCountEl) return;
    cartCountEl.textContent = count;
    cartCountEl.style.display = count > 0 ? 'flex' : 'none';
    localStorage.setItem('tb_cart', count);
  }

  updateBadge();

  // Animação de voar até o carrinho
  function flyToCart(fromEl) {
    if (!flyEl || !cartBtn || !fromEl) return;

    const srcR  = fromEl.getBoundingClientRect();
    const dstR  = cartBtn.getBoundingClientRect();

    flyEl.style.left    = `${srcR.left + srcR.width / 2 - 12}px`;
    flyEl.style.top     = `${srcR.top  + srcR.height / 2 - 12}px`;
    flyEl.style.opacity = '1';
    flyEl.style.setProperty('--tx', `${dstR.left - srcR.left}px`);
    flyEl.style.setProperty('--ty', `${dstR.top  - srcR.top}px`);

    flyEl.classList.remove('run');
    void flyEl.offsetWidth; // force reflow
    flyEl.classList.add('run');

    setTimeout(() => { flyEl.classList.remove('run'); flyEl.style.opacity = '0'; }, 720);
  }

  // Expõe globalmente para os botões de compra
  window.addToCart = function (btnEl, productId) {
    count++;
    updateBadge();
    flyToCart(btnEl);

    // Feedback visual no botão
    const orig = btnEl.textContent;
    btnEl.textContent = t('added');
    btnEl.classList.add('added');
    btnEl.disabled = true;

    setTimeout(() => {
      btnEl.textContent = t('buy');
      btnEl.classList.remove('added');
      btnEl.disabled = false;
    }, 1600);

    showToast(t('toastCart'));
  };
})();
/* =====================================================
   products.js — Favoritar e comprar nos cards
   ===================================================== */
(function () {

  // Delega eventos para todos os cards de produto
  document.addEventListener('click', (e) => {

    /* ── Botão Comprar ── */
    const buyBtn = e.target.closest('.btn-buy');
    if (buyBtn) {
      e.stopPropagation();
      const card = buyBtn.closest('.prod-card');
      const id   = card?.dataset.id || '0';
      window.addToCart?.(buyBtn, id);
      return;
    }

    /* ── Botão Favoritar ── */
    const favBtn = e.target.closest('.prod-fav');
    if (favBtn) {
      e.stopPropagation();
      favBtn.classList.toggle('active');
      favBtn.classList.remove('pop');
      void favBtn.offsetWidth;
      favBtn.classList.add('pop');
      favBtn.textContent = favBtn.classList.contains('active') ? '♥' : '♡';
      favBtn.setAttribute('aria-label', favBtn.classList.contains('active') ? 'Remover dos favoritos' : 'Adicionar aos favoritos');
      if (favBtn.classList.contains('active')) showToast(t('toastFav'));
    }
  });

  // Remove classe pop após animação
  document.addEventListener('animationend', (e) => {
    if (e.target.classList.contains('prod-fav')) {
      e.target.classList.remove('pop');
    }
  });

})();
/* =====================================================
   carousel.js — Carrossel de produtos em destaque
   ===================================================== */
(function () {
  const viewport  = document.getElementById('featViewport');
  const track     = document.getElementById('featTrack');
  const btnPrev   = document.getElementById('featPrev');
  const btnNext   = document.getElementById('featNext');
  const tabBtns   = document.querySelectorAll('.tab');
  if (!track) return;

  let offset = 0;
  let touchX = 0;

  function getItemWidth() {
    const first = track.querySelector('.prod-card');
    if (!first) return 236;
    return first.offsetWidth + 16; // width + gap
  }

  function maxOffset() {
    const vw    = viewport.offsetWidth;
    const iw    = getItemWidth();
    const count = track.querySelectorAll('.prod-card').length;
    return Math.max(0, Math.floor(count - vw / iw));
  }

  function slideTo(n) {
    offset = Math.max(0, Math.min(n, maxOffset()));
    track.style.transform = `translateX(-${offset * getItemWidth()}px)`;
  }

  btnPrev?.addEventListener('click', () => slideTo(offset - 1));
  btnNext?.addEventListener('click', () => slideTo(offset + 1));

  // Swipe
  viewport?.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  viewport?.addEventListener('touchend',   e => {
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) slideTo(dx < 0 ? offset + 1 : offset - 1);
  }, { passive: true });

  // Tabs (apenas visual — em produção filtraria os produtos via AJAX/API)
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      offset = 0;
      track.style.transform = 'translateX(0)';
    });
  });

  // Reseta ao redimensionar
  window.addEventListener('resize', () => slideTo(0), { passive: true });
})();
/* =====================================================
   newsletter.js — Cadastro de e-mail
   ===================================================== */
(function () {
  const input = document.getElementById('newsEmail');
  const btn   = document.getElementById('newsBtn');
  if (!input || !btn) return;

  function subscribe() {
    const email = input.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      input.style.borderColor = '#ef4444';
      input.focus();
      setTimeout(() => { input.style.borderColor = ''; }, 1800);
      return;
    }

    // Sucesso
    btn.textContent = '✅ Inscrito!';
    btn.classList.add('success');
    btn.disabled = true;
    input.value  = '';

    showToast(t('toastNews'));

    setTimeout(() => {
      btn.textContent = 'Quero Ofertas! 🎁';
      btn.classList.remove('success');
      btn.disabled = false;
    }, 3500);
  }

  btn.addEventListener('click', subscribe);
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter') subscribe(); });
})();
/* =====================================================
   scroll.js — Fade-in ao rolar (IntersectionObserver)
   ===================================================== */
(function () {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
})();
