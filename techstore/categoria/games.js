/* =====================================================
   games.js — TechBuild Store Games & Consoles
   ===================================================== */

// ── DADOS DE PRODUTOS (Games & Consoles) ──
const GAMES_DB = [
    {
        id: 1,
        name: 'PlayStation 5 Slim 1TB',
        type: 'console',
        platform: 'ps5',
        genre: 'multi',
        rating: 'l',
        price: 4999,
        oldPrice: 6499,
        stars: 4.9,
        reviews: 1234,
        emoji: '🎮',
        specs: ['1TB SSD', 'Slim', 'Controle DualSense'],
        discount: 23
    },
    {
        id: 2,
        name: 'Xbox Series X 1TB',
        type: 'console',
        platform: 'xbox',
        genre: 'multi',
        rating: 'l',
        price: 4499,
        oldPrice: 5999,
        stars: 4.8,
        reviews: 892,
        emoji: '🎮',
        specs: ['1TB SSD', '4K 120fps', 'Game Pass'],
        discount: 25
    },
    {
        id: 3,
        name: 'Nintendo Switch OLED 64GB',
        type: 'console',
        platform: 'switch',
        genre: 'multi',
        rating: 'l',
        price: 2799,
        oldPrice: 3999,
        stars: 4.7,
        reviews: 1567,
        emoji: '🎮',
        specs: ['64GB', 'Tela OLED', 'Portátil'],
        discount: 30
    },
    {
        id: 4,
        name: 'Elden Ring PS5',
        type: 'jogo',
        platform: 'ps5',
        genre: 'rpg',
        rating: '16',
        price: 299,
        oldPrice: 399,
        stars: 4.9,
        reviews: 5234,
        emoji: '⚔️',
        specs: ['RPG Ação', 'Mundo Aberto', 'Multijogador'],
        discount: 25
    },
    {
        id: 5,
        name: 'Starfield Xbox Series X',
        type: 'jogo',
        platform: 'xbox',
        genre: 'rpg',
        rating: '16',
        price: 349,
        oldPrice: 499,
        stars: 4.6,
        reviews: 3456,
        emoji: '🚀',
        specs: ['RPG Sci-Fi', 'Mundo Aberto', 'Bethesda'],
        discount: 30
    },
    {
        id: 6,
        name: 'The Legend of Zelda: Tears of the Kingdom',
        type: 'jogo',
        platform: 'switch',
        genre: 'aventura',
        rating: 'l',
        price: 349,
        oldPrice: 449,
        stars: 4.9,
        reviews: 4567,
        emoji: '🗡️',
        specs: ['Aventura', 'Puzzle', 'Nintendo'],
        discount: 22
    },
    {
        id: 7,
        name: 'Controle DualSense PS5 Branco',
        type: 'acessorio',
        platform: 'ps5',
        genre: 'multi',
        rating: 'l',
        price: 449,
        oldPrice: 599,
        stars: 4.8,
        reviews: 2345,
        emoji: '🎮',
        specs: ['Haptic Feedback', 'Gatilhos Adaptativos', 'Branco'],
        discount: 25
    },
    {
        id: 8,
        name: 'Meta Quest 3 128GB VR',
        type: 'vr',
        platform: 'multi',
        genre: 'multi',
        rating: '10',
        price: 2999,
        oldPrice: 4299,
        stars: 4.7,
        reviews: 1234,
        emoji: '🥽',
        specs: ['128GB', 'Realidade Mista', 'Wireless'],
        discount: 30
    },
    {
        id: 9,
        name: 'Cyberpunk 2077 PS5',
        type: 'jogo',
        platform: 'ps5',
        genre: 'acao',
        rating: '18',
        price: 199,
        oldPrice: 349,
        stars: 4.5,
        reviews: 2156,
        emoji: '🌃',
        specs: ['Ação RPG', 'Mundo Aberto', 'CD Projekt Red'],
        discount: 43
    },
    {
        id: 10,
        name: 'Forza Motorsport 2024 Xbox',
        type: 'jogo',
        platform: 'xbox',
        genre: 'esportes',
        rating: 'l',
        price: 299,
        oldPrice: 449,
        stars: 4.6,
        reviews: 1876,
        emoji: '🏎️',
        specs: ['Corrida', 'Multiplayer', 'Realista'],
        discount: 33
    },
    {
        id: 11,
        name: 'Nintendo Switch Pro Controller',
        type: 'acessorio',
        platform: 'switch',
        genre: 'multi',
        rating: 'l',
        price: 449,
        oldPrice: 599,
        stars: 4.7,
        reviews: 1567,
        emoji: '🎮',
        specs: ['Pro Controller', 'Wireless', 'Bateria 40h'],
        discount: 25
    },
    {
        id: 12,
        name: 'Final Fantasy VII Rebirth PS5',
        type: 'jogo',
        platform: 'ps5',
        genre: 'rpg',
        rating: '16',
        price: 349,
        oldPrice: 449,
        stars: 4.8,
        reviews: 2345,
        emoji: '⚡',
        specs: ['RPG', 'Ação', 'Square Enix'],
        discount: 22
    },
    {
        id: 13,
        name: 'Headset SteelSeries Arctis Nova',
        type: 'acessorio',
        platform: 'multi',
        genre: 'multi',
        rating: 'l',
        price: 799,
        oldPrice: 1099,
        stars: 4.8,
        reviews: 1234,
        emoji: '🎧',
        specs: ['Wireless', 'Surround 7.1', 'Multiplataforma'],
        discount: 27
    },
    {
        id: 14,
        name: 'Hogwarts Legacy PS5',
        type: 'jogo',
        platform: 'ps5',
        genre: 'aventura',
        rating: '12',
        price: 199,
        oldPrice: 349,
        stars: 4.5,
        reviews: 3456,
        emoji: '🪄',
        specs: ['Aventura', 'Magia', 'Mundo Aberto'],
        discount: 43
    },
    {
        id: 15,
        name: 'PlayStation VR2 Headset',
        type: 'vr',
        platform: 'ps5',
        genre: 'multi',
        rating: '10',
        price: 3499,
        oldPrice: 4999,
        stars: 4.7,
        reviews: 876,
        emoji: '🥽',
        specs: ['4K HDR', '110° FOV', 'Eye Tracking'],
        discount: 30
    },
    {
        id: 16,
        name: 'Balatro Nintendo Switch',
        type: 'jogo',
        platform: 'switch',
        genre: 'puzzle',
        rating: 'l',
        price: 99,
        oldPrice: 149,
        stars: 4.9,
        reviews: 2134,
        emoji: '🃏',
        specs: ['Puzzle', 'Roguelike', 'Indie'],
        discount: 34
    }
];

// ── GERENCIADOR DE FAVORITOS ──
const FavoritesManager = {
    storageKey: 'techbuild-favorites',

    load() {
        const stored = localStorage.getItem(this.storageKey);
        return stored ? JSON.parse(stored) : [];
    },

    save(favorites) {
        localStorage.setItem(this.storageKey, JSON.stringify(favorites));
    },

    isFavorite(productId) {
        return this.load().includes(productId);
    },

    toggle(productId) {
        const favorites = this.load();
        const index = favorites.indexOf(productId);
        if (index > -1) {
            favorites.splice(index, 1);
        } else {
            favorites.push(productId);
        }
        this.save(favorites);
        return !favorites.includes(productId);
    }
};

// ── FILTROS ──
const FilterManager = {
    filters: {
        price: '',
        types: [],
        platforms: [],
        genre: '',
        rating: '',
        search: ''
    },

    applyFilters(products) {
        let filtered = [...products];

        // Filtro de preço
        if (this.filters.price) {
            const [min, max] = this.getPriceRange(this.filters.price);
            filtered = filtered.filter(p => p.price >= min && (max === Infinity ? true : p.price <= max));
        }

        // Filtro de tipo
        if (this.filters.types.length > 0) {
            filtered = filtered.filter(p => this.filters.types.includes(p.type));
        }

        // Filtro de plataforma
        if (this.filters.platforms.length > 0) {
            filtered = filtered.filter(p => this.filters.platforms.includes(p.platform));
        }

        // Filtro de gênero
        if (this.filters.genre) {
            filtered = filtered.filter(p => p.genre === this.filters.genre);
        }

        // Filtro de classificação
        if (this.filters.rating) {
            filtered = filtered.filter(p => p.rating === this.filters.rating);
        }

        // Filtro de busca
        if (this.filters.search) {
            const query = this.filters.search.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(query)
            );
        }

        return filtered;
    },

    getPriceRange(range) {
        const ranges = {
            '0-300': [0, 300],
            '300-800': [300, 800],
            '800-2000': [800, 2000],
            '2000': [2000, Infinity]
        };
        return ranges[range] || [0, Infinity];
    }
};

// ── RENDERIZADOR DE UI ──
const UIRenderer = {
    renderProducts(products) {
        const grid = document.getElementById('productsGrid');
        const emptyState = document.getElementById('emptyState');
        const productCount = document.getElementById('productCount');

        if (products.length === 0) {
            grid.innerHTML = '';
            emptyState.style.display = 'block';
            productCount.innerText = '0';
            return;
        }

        emptyState.style.display = 'none';
        productCount.innerText = products.length;

        grid.innerHTML = products.map(product => {
            const isFav = FavoritesManager.isFavorite(product.id);
            return `
                <div class="product-card" data-id="${product.id}">
                    <div class="product-image">
                        ${product.emoji}
                        ${product.discount ? `<span class="product-badge">-${product.discount}%</span>` : ''}
                    </div>
                    <div class="product-info">
                        <h3 class="product-name">${product.name}</h3>
                        <div class="product-specs">
                            ${product.specs.map(spec => `<span class="spec-item">${spec}</span>`).join('')}
                        </div>
                        <div class="product-rating">⭐ ${product.stars} (${product.reviews})</div>
                        <div class="product-price">R$ ${product.price.toLocaleString('pt-BR')}</div>
                        <div class="product-actions">
                            <button class="btn-buy" data-id="${product.id}">🛒 Comprar</button>
                            <button class="btn-fav ${isFav ? 'active' : ''}" data-id="${product.id}">❤️</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
};

// ── TOAST NOTIFICATION ──
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.innerText = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ── INICIALIZAÇÃO ──
document.addEventListener('DOMContentLoaded', () => {
    // Renderizar produtos iniciais
    let filtered = FilterManager.applyFilters(GAMES_DB);
    UIRenderer.renderProducts(filtered);

    // ── FILTRO DE PREÇO ──
    const priceFilter = document.getElementById('priceFilter');
    priceFilter.addEventListener('change', (e) => {
        FilterManager.filters.price = e.target.value;
        filtered = FilterManager.applyFilters(GAMES_DB);
        UIRenderer.renderProducts(filtered);
        attachEventListeners();
    });

    // ── FILTRO DE TIPO ──
    const typeFilters = document.querySelectorAll('.type-filter');
    typeFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            FilterManager.filters.types = Array.from(typeFilters)
                .filter(f => f.checked)
                .map(f => f.value);
            filtered = FilterManager.applyFilters(GAMES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE PLATAFORMA ──
    const platformFilters = document.querySelectorAll('.platform-filter');
    platformFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            FilterManager.filters.platforms = Array.from(platformFilters)
                .filter(f => f.checked)
                .map(f => f.value);
            filtered = FilterManager.applyFilters(GAMES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE GÊNERO ──
    const genreFilter = document.getElementById('genreFilter');
    genreFilter.addEventListener('change', (e) => {
        FilterManager.filters.genre = e.target.value;
        filtered = FilterManager.applyFilters(GAMES_DB);
        UIRenderer.renderProducts(filtered);
        attachEventListeners();
    });

    // ── FILTRO DE CLASSIFICAÇÃO ──
    const ratingFilter = document.getElementById('ratingFilter');
    ratingFilter.addEventListener('change', (e) => {
        FilterManager.filters.rating = e.target.value;
        filtered = FilterManager.applyFilters(GAMES_DB);
        UIRenderer.renderProducts(filtered);
        attachEventListeners();
    });

    // ── ORDENAÇÃO ──
    const sortFilter = document.getElementById('sortFilter');
    sortFilter.addEventListener('change', (e) => {
        const sort = e.target.value;
        const sorted = [...filtered];
        
        switch (sort) {
            case 'price-asc':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                sorted.sort((a, b) => b.stars - a.stars);
                break;
            default:
                break;
        }
        
        UIRenderer.renderProducts(sorted);
        attachEventListeners();
    });

    // ── BUSCA ──
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            FilterManager.filters.search = e.target.value;
            filtered = FilterManager.applyFilters(GAMES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    }

    // ── LIMPAR FILTROS ──
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            FilterManager.filters = { price: '', types: [], platforms: [], genre: '', rating: '', search: '' };
            priceFilter.value = '';
            genreFilter.value = '';
            ratingFilter.value = '';
            typeFilters.forEach(f => f.checked = false);
            platformFilters.forEach(f => f.checked = false);
            searchInput.value = '';
            filtered = FilterManager.applyFilters(GAMES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
            showToast('🔄 Filtros limpos!');
        });
    }

    // ── REDEFINIR FILTROS (Empty State) ──
    const resetFiltersBtn = document.getElementById('resetFilters');
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            clearFiltersBtn.click();
        });
    }

    // ── TEMA ──
    const themeBtn = document.getElementById('themeBtn');
    const body = document.body;
    const savedTheme = localStorage.getItem('techbuild-theme') || 'light';
    body.className = savedTheme;

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            if (body.classList.contains('light')) {
                body.className = 'dark';
                localStorage.setItem('techbuild-theme', 'dark');
            } else {
                body.className = 'light';
                localStorage.setItem('techbuild-theme', 'light');
            }
        });
    }

    // ── HAMBURGER MENU ──
    const hamburger = document.getElementById('hamburger');
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('open');
        });
    }

    // ── EVENT LISTENERS PARA BOTÕES ──
    function attachEventListeners() {
        // Comprar
        document.querySelectorAll('.btn-buy').forEach(btn => {
            btn.addEventListener('click', () => {
                showToast('🛒 Produto adicionado ao carrinho!');
            });
        });

        // Favoritar
        document.querySelectorAll('.btn-fav').forEach(btn => {
            btn.addEventListener('click', () => {
                const productId = parseInt(btn.dataset.id);
                const isFav = FavoritesManager.toggle(productId);
                btn.classList.toggle('active');
                showToast(isFav ? '❤️ Adicionado aos favoritos!' : '💔 Removido dos favoritos.');
            });
        });
    }

    attachEventListeners();
});
