/* ═══════════════════════════════════════════════════════════════════════════════
   GAMER.JS — Zona Gamer Premium
   Carrosséis, Partículas, Timer, Animações e Lógica Interativa
   ═══════════════════════════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────────────────────────────────────
// DADOS
// ─────────────────────────────────────────────────────────────────────────────

const SLIDES = [
  { title: '🖥️ PCs Gamer', price: 'A partir de R$ 5.000', icon: '🖥️' },
  { title: '🎮 PlayStation 5', price: 'R$ 4.999', icon: '🎮' },
  { title: '🎮 Xbox Series X', price: 'R$ 4.999', icon: '🎮' },
  { title: '🎮 Nintendo Switch', price: 'A partir de R$ 2.999', icon: '🎮' },
  { title: '☁️ Game Pass Ultimate', price: 'R$ 59,99/mês', icon: '☁️' },
  { title: '🎁 Gift Cards', price: 'Valores variados', icon: '🎁' },
  { title: '⚡ RTX Setup Gamer', price: 'A partir de R$ 8.000', icon: '⚡' }
];

const CATEGORIES = [
  { name: 'PCs Gamer', icon: '🖥️' },
  { name: 'Consoles', icon: '🎮' },
  { name: 'Headsets', icon: '🎧' },
  { name: 'Teclados', icon: '⌨️' },
  { name: 'Mouse', icon: '🖱️' },
  { name: 'Gift Cards', icon: '🎁' },
  { name: 'Game Pass', icon: '☁️' },
  { name: 'Jogos', icon: '🎮' },
  { name: 'Cadeiras', icon: '🪑' },
  { name: 'RGB', icon: '💡' }
];

const PCS_GAMER = [
  { name: 'RTX 4090 Beast', price: 'R$ 15.999', fps: '240+', badge: 'Ultra Gamer' },
  { name: 'RTX 4080 Pro', price: 'R$ 12.999', fps: '180+', badge: 'Mais Vendido' },
  { name: 'RTX 4070 Ti', price: 'R$ 9.999', fps: '144+', badge: '' },
  { name: 'RTX 4070', price: 'R$ 7.999', fps: '120+', badge: '' },
  { name: 'RTX 4060 Entry', price: 'R$ 5.999', fps: '60+', badge: '' }
];

const CONSOLES = [
  { name: 'PS5 Slim', price: 'R$ 4.999', icon: '🎮' },
  { name: 'Xbox Series X', price: 'R$ 4.999', icon: '🎮' },
  { name: 'Nintendo Switch OLED', price: 'R$ 3.999', icon: '🎮' }
];

const SERVICES = [
  { name: 'Xbox Game Pass', price: 'R$ 59,99/mês', icon: '☁️' },
  { name: 'PS Plus Premium', price: 'R$ 79,90/mês', icon: '🎮' },
  { name: 'EA Play', price: 'R$ 29,90/mês', icon: '⚡' },
  { name: 'Ubisoft+', price: 'R$ 59,90/mês', icon: '🎮' }
];

const GIFTCARDS = [
  { name: 'PSN Card', price: 'R$ 50 - R$ 500', icon: '🎮' },
  { name: 'Xbox Card', price: 'R$ 50 - R$ 500', icon: '🎮' },
  { name: 'Steam Wallet', price: 'R$ 50 - R$ 500', icon: '💻' },
  { name: 'Nintendo Card', price: 'R$ 50 - R$ 500', icon: '🎮' }
];

const GAMES = [
  { name: 'Elden Ring', icon: '⚔️', rating: '9.5' },
  { name: 'Baldur\'s Gate 3', icon: '🐉', rating: '9.7' },
  { name: 'Cyberpunk 2077', icon: '🌃', rating: '8.9' },
  { name: 'Starfield', icon: '🚀', rating: '9.2' },
  { name: 'Final Fantasy XVI', icon: '✨', rating: '9.0' },
  { name: 'Forza Motorsport', icon: '🏎️', rating: '8.8' }
];

const COMMUNITY = [
  { name: 'Setup RTX 4090', author: 'GamerPro', likes: 1234 },
  { name: 'Streaming Setup', author: 'TechGuru', likes: 892 },
  { name: 'RGB Paradise', author: 'NeonKing', likes: 2156 },
  { name: 'Minimalist Desk', author: 'CleanCode', likes: 567 }
];

const SETUP_ITEMS = {
  keyboard: [
    { name: 'Corsair K95 Platinum', price: 1500 },
    { name: 'Razer Huntsman V3', price: 1200 },
    { name: 'SteelSeries Apex Pro', price: 1100 }
  ],
  mouse: [
    { name: 'Logitech G Pro X', price: 500 },
    { name: 'Razer DeathAdder V3', price: 450 },
    { name: 'SteelSeries Rival 5', price: 400 }
  ],
  headset: [
    { name: 'Sony WH-1000XM5', price: 2000 },
    { name: 'Corsair Virtuoso', price: 1500 },
    { name: 'HyperX Cloud Orbit', price: 1200 }
  ],
  monitor: [
    { name: 'ASUS ROG Swift 360Hz', price: 3000 },
    { name: 'LG UltraGear 240Hz', price: 2500 },
    { name: 'Dell Alienware 144Hz', price: 2000 }
  ],
  chair: [
    { name: 'Secretlab Titan Evo', price: 2500 },
    { name: 'Herman Miller Aeron', price: 3000 },
    { name: 'DXRacer King Series', price: 1800 }
  ],
  rgb: [
    { name: 'Nanoleaf Essentials', price: 800 },
    { name: 'Philips Hue Setup', price: 1200 },
    { name: 'NZXT Hue 2', price: 600 }
  ]
};

// ─────────────────────────────────────────────────────────────────────────────
// RENDERIZADORES
// ─────────────────────────────────────────────────────────────────────────────

function renderSlides() {
  const container = document.getElementById('slidesContainer');
  const dotsContainer = document.getElementById('sliderDots');

  container.innerHTML = SLIDES.map(slide => `
    <div class="slide">
      <div class="slide-content">
        <div class="slide-title">${slide.title}</div>
        <div class="slide-price">${slide.price}</div>
        <button class="slide-btn">Comprar Agora</button>
      </div>
    </div>
  `).join('');

  dotsContainer.innerHTML = SLIDES.map((_, i) => `
    <div class="dot ${i === 0 ? 'active' : ''}" data-index="${i}"></div>
  `).join('');
}

function renderCategories() {
  const grid = document.getElementById('categoriesGrid');
  grid.innerHTML = CATEGORIES.map(cat => `
    <div class="category-card">
      <div class="category-icon">${cat.icon}</div>
      <div class="category-name">${cat.name}</div>
    </div>
  `).join('');
}

function renderPcsGamer() {
  const carousel = document.getElementById('pcsCarousel');
  carousel.innerHTML = PCS_GAMER.map(pc => `
    <div class="product-card">
      <div class="product-image">🖥️</div>
      <div class="product-name">${pc.name}</div>
      <div class="product-specs">
        <span class="spec-tag">FPS: ${pc.fps}</span>
        ${pc.badge ? `<span class="spec-tag">${pc.badge}</span>` : ''}
      </div>
      <div class="product-price">${pc.price}</div>
      <button class="product-btn">Comprar</button>
    </div>
  `).join('');
}

function renderConsoles() {
  const grid = document.getElementById('consolesGrid');
  grid.innerHTML = CONSOLES.map(console => `
    <div class="product-card">
      <div class="product-image">${console.icon}</div>
      <div class="product-name">${console.name}</div>
      <div class="product-price">${console.price}</div>
      <button class="product-btn">Comprar</button>
    </div>
  `).join('');
}

function renderServices() {
  const grid = document.getElementById('servicesGrid');
  grid.innerHTML = SERVICES.map(service => `
    <div class="product-card">
      <div class="product-image">${service.icon}</div>
      <div class="product-name">${service.name}</div>
      <div class="product-price">${service.price}</div>
      <button class="product-btn">Assinar</button>
    </div>
  `).join('');
}

function renderGiftCards() {
  const grid = document.getElementById('giftcardsGrid');
  grid.innerHTML = GIFTCARDS.map(card => `
    <div class="product-card">
      <div class="product-image">${card.icon}</div>
      <div class="product-name">${card.name}</div>
      <div class="product-price">${card.price}</div>
      <button class="product-btn">Comprar</button>
    </div>
  `).join('');
}

function renderGames() {
  const grid = document.getElementById('gamesGrid');
  grid.innerHTML = GAMES.map(game => `
    <div class="product-card">
      <div class="product-image">${game.icon}</div>
      <div class="product-name">${game.name}</div>
      <div class="product-specs">
        <span class="spec-tag">⭐ ${game.rating}</span>
      </div>
      <button class="product-btn">Explorar</button>
    </div>
  `).join('');
}

function renderFlashDeals() {
  const grid = document.getElementById('flashDealsGrid');
  const deals = [...PCS_GAMER, ...CONSOLES].slice(0, 6);
  grid.innerHTML = deals.map(deal => `
    <div class="product-card">
      <div class="product-image">⚡</div>
      <div class="product-name">${deal.name}</div>
      <div class="product-price">${deal.price}</div>
      <button class="product-btn">Comprar</button>
    </div>
  `).join('');
}

function renderCommunity() {
  const grid = document.getElementById('communityGrid');
  grid.innerHTML = COMMUNITY.map(item => `
    <div class="product-card">
      <div class="product-image">📸</div>
      <div class="product-name">${item.name}</div>
      <div class="product-specs">
        <span class="spec-tag">Por: ${item.author}</span>
      </div>
      <div class="product-price">❤️ ${item.likes}</div>
      <button class="product-btn">Ver Mais</button>
    </div>
  `).join('');
}

function renderSetupSelects() {
  for (const [key, items] of Object.entries(SETUP_ITEMS)) {
    const select = document.getElementById(`${key}Select`);
    select.innerHTML = '<option value="">Selecione um ' + key + '</option>' +
      items.map((item, i) => `<option value="${i}">${item.name} - R$ ${item.price}</option>`).join('');
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// SLIDER LOGIC
// ─────────────────────────────────────────────────────────────────────────────

let currentSlide = 0;

function updateSlide() {
  const container = document.getElementById('slidesContainer');
  container.style.transform = `translateX(-${currentSlide * 100}%)`;

  document.querySelectorAll('.dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % SLIDES.length;
  updateSlide();
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + SLIDES.length) % SLIDES.length;
  updateSlide();
}

// Auto-play slides
setInterval(nextSlide, 5000);

// ─────────────────────────────────────────────────────────────────────────────
// FLASH DEALS TIMER
// ─────────────────────────────────────────────────────────────────────────────

function updateFlashTimer() {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  tomorrow.setHours(0, 0, 0, 0);

  const diff = tomorrow - now;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const timerEl = document.getElementById('flashTimer');
  if (timerEl) {
    timerEl.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }
}

setInterval(updateFlashTimer, 1000);

// ─────────────────────────────────────────────────────────────────────────────
// SETUP BUILDER
// ─────────────────────────────────────────────────────────────────────────────

function updateSetupSummary() {
  const items = [];
  let total = 0;

  for (const [key, itemList] of Object.entries(SETUP_ITEMS)) {
    const select = document.getElementById(`${key}Select`);
    const index = parseInt(select.value);
    if (index >= 0) {
      const item = itemList[index];
      items.push({ name: item.name, price: item.price });
      total += item.price;
    }
  }

  const setupItems = document.getElementById('setupItems');
  setupItems.innerHTML = items.map(item => `
    <div class="setup-item">${item.name} - R$ ${item.price}</div>
  `).join('');

  document.getElementById('setupPrice').textContent = `R$ ${total.toLocaleString('pt-BR')}`;
}

// ─────────────────────────────────────────────────────────────────────────────
// PARTÍCULAS
// ─────────────────────────────────────────────────────────────────────────────

function createParticles() {
  const container = document.getElementById('particlesContainer');
  const particleCount = window.innerWidth > 768 ? 50 : 20;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 20 + 's';
    particle.style.animationDuration = (20 + Math.random() * 10) + 's';
    container.appendChild(particle);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// TOAST
// ─────────────────────────────────────────────────────────────────────────────

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}

// ─────────────────────────────────────────────────────────────────────────────
// INICIALIZAÇÃO
// ─────────────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Renderizar tudo
  renderSlides();
  renderCategories();
  renderPcsGamer();
  renderConsoles();
  renderServices();
  renderGiftCards();
  renderGames();
  renderFlashDeals();
  renderCommunity();
  renderSetupSelects();
  createParticles();
  updateFlashTimer();

  // Slider controls
  document.getElementById('nextSlide').addEventListener('click', nextSlide);
  document.getElementById('prevSlide').addEventListener('click', prevSlide);

  document.querySelectorAll('.dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
      currentSlide = parseInt(e.target.dataset.index);
      updateSlide();
    });
  });

  // Carousel controls
  const pcsCarousel = document.getElementById('pcsCarousel');
  document.getElementById('pcsNext').addEventListener('click', () => {
    pcsCarousel.scrollBy({ left: 300, behavior: 'smooth' });
  });
  document.getElementById('pcsPrev').addEventListener('click', () => {
    pcsCarousel.scrollBy({ left: -300, behavior: 'smooth' });
  });

  // Setup selects
  for (const key of Object.keys(SETUP_ITEMS)) {
    document.getElementById(`${key}Select`).addEventListener('change', updateSetupSummary);
  }

  // Add to cart buttons
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('product-btn')) {
      showToast('✓ Produto adicionado ao carrinho!');
    }
    if (e.target.classList.contains('slide-btn')) {
      showToast('✓ Produto adicionado ao carrinho!');
    }
  });

  // Add setup button
  const addSetupBtn = document.querySelector('.btn-add-setup');
  if (addSetupBtn) {
    addSetupBtn.addEventListener('click', () => {
      showToast('✓ Setup adicionado ao carrinho!');
    });
  }

  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('light-mode');
      showToast('Tema alterado!');
    });
  }
});
