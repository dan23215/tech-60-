/* =====================================================
   categoria.js — TechBuild Store Category Management
   ===================================================== */

// ── DADOS DE PRODUTOS (Drones) ──
const DRONES_DB = [
    {
        id: 1,
        name: 'DJI Air 3S 4K',
        brand: 'dji',
        price: 5999,
        oldPrice: 7499,
        rating: 4.8,
        reviews: 234,
        emoji: '🚁',
        specs: ['4K', '46 min voo', 'GPS'],
        discount: 20
    },
    {
        id: 2,
        name: 'DJI Mini 4 Pro',
        brand: 'dji',
        price: 3499,
        oldPrice: 4299,
        rating: 4.7,
        reviews: 567,
        emoji: '🚁',
        specs: ['4K', '34 min voo', 'Compacto'],
        discount: 18
    },
    {
        id: 3,
        name: 'Autel EVO Lite+',
        brand: 'autel',
        price: 6499,
        oldPrice: 8299,
        rating: 4.6,
        reviews: 189,
        emoji: '🚁',
        specs: ['4K', '42 min voo', 'Profissional'],
        discount: 22
    },
    {
        id: 4,
        name: 'Parrot Anafi Extended',
        brand: 'parrot',
        price: 4299,
        oldPrice: 5599,
        rating: 4.5,
        reviews: 156,
        emoji: '🚁',
        specs: ['4K', '28 min voo', 'Portátil'],
        discount: 23
    },
    {
        id: 5,
        name: 'DJI Mavic 3 Pro',
        brand: 'dji',
        price: 9999,
        oldPrice: 12999,
        rating: 4.9,
        reviews: 412,
        emoji: '🚁',
        specs: ['4K', '46 min voo', 'Câmera Zoom'],
        discount: 23
    },
    {
        id: 6,
        name: 'Hubsan Zino 3 Pro',
        brand: 'hubsan',
        price: 2299,
        oldPrice: 2999,
        rating: 4.3,
        reviews: 98,
        emoji: '🚁',
        specs: ['4K', '31 min voo', 'Iniciante'],
        discount: 23
    },
    {
        id: 7,
        name: 'DJI Air 2S',
        brand: 'dji',
        price: 4799,
        oldPrice: 6299,
        rating: 4.7,
        reviews: 345,
        emoji: '🚁',
        specs: ['4K', '31 min voo', 'Sensor 1"'],
        discount: 24
    },
    {
        id: 8,
        name: 'Autel EVO Max 4T',
        brand: 'autel',
        price: 11999,
        oldPrice: 15999,
        rating: 4.8,
        reviews: 267,
        emoji: '🚁',
        specs: ['4K', '42 min voo', 'Thermal'],
        discount: 25
    },
    {
        id: 9,
        name: 'Parrot Bebop 2',
        brand: 'parrot',
        price: 1499,
        oldPrice: 1999,
        rating: 4.2,
        reviews: 234,
        emoji: '🚁',
        specs: ['1080p', '25 min voo', 'Básico'],
        discount: 25
    },
    {
        id: 10,
        name: 'DJI Avata 2',
        brand: 'dji',
        price: 3999,
        oldPrice: 5299,
        rating: 4.6,
        reviews: 289,
        emoji: '🚁',
        specs: ['1080p', '23 min voo', 'FPV'],
        discount: 25
    },
    {
        id: 11,
        name: 'Hubsan H117S Zino',
        brand: 'hubsan',
        price: 1899,
        oldPrice: 2499,
        rating: 4.1,
        reviews: 167,
        emoji: '🚁',
        specs: ['4K', '23 min voo', 'Iniciante'],
        discount: 24
    },
    {
        id: 12,
        name: 'Autel EVO II Pro',
        brand: 'autel',
        price: 7999,
        oldPrice: 10499,
        rating: 4.7,
        reviews: 223,
        emoji: '🚁',
        specs: ['4K', '42 min voo', 'Zoom 6x'],
        discount: 24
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
        brands: [],
        resolutions: [],
        flightTime: '',
        search: ''
    },

    applyFilters(products) {
        let filtered = [...products];

        // Filtro de preço
        if (this.filters.price) {
            const [min, max] = this.getPriceRange(this.filters.price);
            filtered = filtered.filter(p => p.price >= min && (max === Infinity ? true : p.price <= max));
        }

        // Filtro de marca
        if (this.filters.brands.length > 0) {
            filtered = filtered.filter(p => this.filters.brands.includes(p.brand));
        }

        // Filtro de resolução
        if (this.filters.resolutions.length > 0) {
            filtered = filtered.filter(p => 
                this.filters.resolutions.some(res => p.specs.some(spec => spec.includes(res)))
            );
        }

        // Filtro de tempo de voo
        if (this.filters.flightTime) {
            filtered = filtered.filter(p => {
                const flightTime = parseInt(p.specs[1]);
                switch (this.filters.flightTime) {
                    case '30': return flightTime <= 30;
                    case '45': return flightTime > 30 && flightTime <= 45;
                    case '60': return flightTime > 45;
                    default: return true;
                }
            });
        }

        // Filtro de busca
        if (this.filters.search) {
            const query = this.filters.search.toLowerCase();
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.brand.toLowerCase().includes(query)
            );
        }

        return filtered;
    },

    getPriceRange(range) {
        const ranges = {
            '0-2000': [0, 2000],
            '2000-5000': [2000, 5000],
            '5000-10000': [5000, 10000],
            '10000': [10000, Infinity]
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
                        <div class="product-rating">⭐ ${product.rating} (${product.reviews})</div>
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
    let filtered = FilterManager.applyFilters(DRONES_DB);
    UIRenderer.renderProducts(filtered);

    // ── FILTRO DE PREÇO ──
    const priceFilter = document.getElementById('priceFilter');
    priceFilter.addEventListener('change', (e) => {
        FilterManager.filters.price = e.target.value;
        filtered = FilterManager.applyFilters(DRONES_DB);
        UIRenderer.renderProducts(filtered);
        attachEventListeners();
    });

    // ── FILTRO DE MARCA ──
    const brandFilters = document.querySelectorAll('.brand-filter');
    brandFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            FilterManager.filters.brands = Array.from(brandFilters)
                .filter(f => f.checked)
                .map(f => f.value);
            filtered = FilterManager.applyFilters(DRONES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE RESOLUÇÃO ──
    const resolutionFilters = document.querySelectorAll('.resolution-filter');
    resolutionFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            FilterManager.filters.resolutions = Array.from(resolutionFilters)
                .filter(f => f.checked)
                .map(f => f.value);
            filtered = FilterManager.applyFilters(DRONES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE TEMPO DE VOO ──
    const flightTimeFilter = document.getElementById('flightTimeFilter');
    flightTimeFilter.addEventListener('change', (e) => {
        FilterManager.filters.flightTime = e.target.value;
        filtered = FilterManager.applyFilters(DRONES_DB);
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
                sorted.sort((a, b) => b.rating - a.rating);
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
            filtered = FilterManager.applyFilters(DRONES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    }

    // ── LIMPAR FILTROS ──
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            FilterManager.filters = { price: '', brands: [], resolutions: [], flightTime: '', search: '' };
            priceFilter.value = '';
            flightTimeFilter.value = '';
            brandFilters.forEach(f => f.checked = false);
            resolutionFilters.forEach(f => f.checked = false);
            searchInput.value = '';
            filtered = FilterManager.applyFilters(DRONES_DB);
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
