/* ═══════════════════════════════════════════════════════════════════════════════
   OFERTAS.JS — Ofertas Relâmpago
   Cronômetro, Filtros Dinâmicos e Gerenciamento de Estoque
   ═══════════════════════════════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────────────────────────────────────
// DADOS DE OFERTAS
// ─────────────────────────────────────────────────────────────────────────────

const FLASH_OFFERS = [
  {
    id: 1,
    name: 'RTX 4090 Beast',
    category: 'computadores',
    originalPrice: 15999,
    currentPrice: 9599,
    discount: 40,
    image: '🖥️',
    stock: 3,
    maxStock: 10,
    rating: 5,
    reviews: 248
  },
  {
    id: 2,
    name: 'PlayStation 5 Slim',
    category: 'games',
    originalPrice: 4999,
    currentPrice: 3499,
    discount: 30,
    image: '🎮',
    stock: 5,
    maxStock: 15,
    rating: 5,
    reviews: 512
  },
  {
    id: 3,
    name: 'iPhone 15 Pro Max',
    category: 'smartphones',
    originalPrice: 8999,
    currentPrice: 5999,
    discount: 33,
    image: '📱',
    stock: 2,
    maxStock: 8,
    rating: 5,
    reviews: 384
  },
  {
    id: 4,
    name: 'Sony WH-1000XM5',
    category: 'audio',
    originalPrice: 2000,
    currentPrice: 1200,
    discount: 40,
    image: '🎧',
    stock: 12,
    maxStock: 20,
    rating: 5,
    reviews: 921
  },
  {
    id: 5,
    name: 'Smart TV 65" 4K',
    category: 'casa',
    originalPrice: 3500,
    currentPrice: 1750,
    discount: 50,
    image: '📺',
    stock: 1,
    maxStock: 5,
    rating: 5,
    reviews: 156
  },
  {
    id: 6,
    name: 'Xbox Series X',
    category: 'games',
    originalPrice: 4999,
    currentPrice: 3999,
    discount: 20,
    image: '🎮',
    stock: 7,
    maxStock: 12,
    rating: 5,
    reviews: 678
  },
  {
    id: 7,
    name: 'MacBook Pro 16"',
    category: 'computadores',
    originalPrice: 12999,
    currentPrice: 8999,
    discount: 31,
    image: '💻',
    stock: 4,
    maxStock: 10,
    rating: 5,
    reviews: 445
  },
  {
    id: 8,
    name: 'Samsung Galaxy S24',
    category: 'smartphones',
    originalPrice: 5999,
    currentPrice: 3999,
    discount: 33,
    image: '📱',
    stock: 6,
    maxStock: 14,
    rating: 5,
    reviews: 789
  },
  {
    id: 9,
    name: 'Lâmpada Inteligente RGB',
    category: 'casa',
    originalPrice: 150,
    currentPrice: 75,
    discount: 50,
    image: '💡',
    stock: 25,
    maxStock: 30,
    rating: 4,
    reviews: 234
  },
  {
    id: 10,
    name: 'Teclado Mecânico RGB',
    category: 'computadores',
    originalPrice: 800,
    currentPrice: 400,
    discount: 50,
    image: '⌨️',
    stock: 8,
    maxStock: 16,
    rating: 5,
    reviews: 567
  },
  {
    id: 11,
    name: 'Fone JBL Flip 6',
    category: 'audio',
    originalPrice: 600,
    currentPrice: 360,
    discount: 40,
    image: '🔊',
    stock: 15,
    maxStock: 25,
    rating: 5,
    reviews: 890
  },
  {
    id: 12,
    name: 'Monitor 144Hz 27"',
    category: 'computadores',
    originalPrice: 1500,
    currentPrice: 900,
    discount: 40,
    image: '🖥️',
    stock: 3,
    maxStock: 8,
    rating: 5,
    reviews: 432
  }
];

let filteredOffers = [...FLASH_OFFERS];

// ─────────────────────────────────────────────────────────────────────────────
// TIMER
// ─────────────────────────────────────────────────────────────────────────────

function updateTimer() {
  const now = new Date();
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  tomorrow.setHours(0, 0, 0, 0);

  const diff = tomorrow - now;
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  const tH = document.getElementById('tH');
  const tM = document.getElementById('tM');
  const tS = document.getElementById('tS');

  if (tH) tH.textContent = String(hours).padStart(2, '0');
  if (tM) tM.textContent = String(minutes).padStart(2, '0');
  if (tS) tS.textContent = String(seconds).padStart(2, '0');
}

setInterval(updateTimer, 1000);

// ─────────────────────────────────────────────────────────────────────────────
// RENDERIZAÇÃO
// ─────────────────────────────────────────────────────────────────────────────

function renderOffers(offers) {
  const grid = document.getElementById('offersGrid');
  
  if (offers.length === 0) {
    grid.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">Nenhuma oferta encontrada com esses filtros.</div>';
    return;
  }

  grid.innerHTML = offers.map(offer => {
    const stockPercentage = (offer.stock / offer.maxStock) * 100;
    const badgeColor = offer.discount >= 40 ? '#22C55E' : offer.discount >= 30 ? '#f59e0b' : '#ef4444';
    
    return `
      <a href="#" class="prod-card" data-id="${offer.id}" style="text-decoration:none;color:inherit;display:block">
        <span class="prod-badge" style="background:${badgeColor}">-${offer.discount}%</span>
        <button class="prod-fav" aria-label="Favoritar" onclick="event.preventDefault()">♡</button>
        <div class="prod-img">${offer.image}</div>
        <div class="prod-info">
          <p class="prod-name">${offer.name}</p>
          <div class="prod-stars">⭐⭐⭐⭐⭐ <span>(${offer.reviews})</span></div>
          <div style="font-size: 12px; color: var(--text-muted); margin: 8px 0;">
            <div style="display: flex; align-items: center; gap: 8px;">
              <span>📦 ${offer.stock} em estoque</span>
              <div style="flex: 1; height: 4px; background: var(--border); border-radius: 2px; overflow: hidden;">
                <div style="height: 100%; background: linear-gradient(90deg, #22C55E, #f59e0b); width: ${stockPercentage}%;"></div>
              </div>
            </div>
          </div>
          <div class="price-row">
            <s class="price-old">R$ ${offer.originalPrice.toLocaleString('pt-BR')}</s>
            <strong class="price-new">R$ ${offer.currentPrice.toLocaleString('pt-BR')}</strong>
          </div>
          <span class="btn-buy">🛒 Comprar Agora</span>
        </div>
      </a>
    `;
  }).join('');

  // Adicionar event listeners aos cards
  document.querySelectorAll('.prod-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const offerId = card.dataset.id;
      const offer = FLASH_OFFERS.find(o => o.id == offerId);
      
      // Trigger flash overlay effect
      const overlay = document.getElementById('flashOverlay');
      if (overlay) {
        overlay.style.display = 'block';
        setTimeout(() => overlay.style.display = 'none', 300);
      }

      // Show toast
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = `✓ ${offer.name} adicionado ao carrinho!`;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
      }
    });
  });
}

function getCategoryName(category) {
  const names = {
    computadores: '💻 Computadores',
    smartphones: '📱 Smartphones',
    games: '🎮 Games',
    audio: '🎧 Áudio',
    casa: '🏠 Casa Inteligente'
  };
  return names[category] || category;
}

// ─────────────────────────────────────────────────────────────────────────────
// FILTROS
// ─────────────────────────────────────────────────────────────────────────────

function applyFilters() {
  const categoryFilter = document.getElementById('categoryFilter')?.value || '';
  const discountFilter = parseInt(document.getElementById('discountFilter')?.value) || 0;
  const sortFilter = document.getElementById('sortFilter')?.value || 'discount';

  // Aplicar filtros
  filteredOffers = FLASH_OFFERS.filter(offer => {
    const matchCategory = !categoryFilter || offer.category === categoryFilter;
    const matchDiscount = offer.discount >= discountFilter;
    return matchCategory && matchDiscount;
  });

  // Aplicar ordenação
  switch (sortFilter) {
    case 'discount':
      filteredOffers.sort((a, b) => b.discount - a.discount);
      break;
    case 'price-low':
      filteredOffers.sort((a, b) => a.currentPrice - b.currentPrice);
      break;
    case 'price-high':
      filteredOffers.sort((a, b) => b.currentPrice - a.currentPrice);
      break;
    case 'stock':
      filteredOffers.sort((a, b) => a.stock - b.stock);
      break;
  }

  renderOffers(filteredOffers);
}

// ─────────────────────────────────────────────────────────────────────────────
// INICIALIZAÇÃO
// ─────────────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  // Renderizar ofertas iniciais
  renderOffers(FLASH_OFFERS);
  updateTimer();

  // Event listeners para filtros
  const categoryFilter = document.getElementById('categoryFilter');
  const discountFilter = document.getElementById('discountFilter');
  const sortFilter = document.getElementById('sortFilter');
  const resetBtn = document.getElementById('resetFilters');

  if (categoryFilter) categoryFilter.addEventListener('change', applyFilters);
  if (discountFilter) discountFilter.addEventListener('change', applyFilters);
  if (sortFilter) sortFilter.addEventListener('change', applyFilters);

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (categoryFilter) categoryFilter.value = '';
      if (discountFilter) discountFilter.value = '';
      if (sortFilter) sortFilter.value = 'discount';
      applyFilters();
      
      const toast = document.getElementById('toast');
      if (toast) {
        toast.textContent = '✓ Filtros limpos!';
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 3000);
      }
    });
  }
});
