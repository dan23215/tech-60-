/* =====================================================
   audio.js — TechBuild Store Audio Products
   ===================================================== */

// ── DADOS DE PRODUTOS (Áudio) ──
const AUDIO_DB = [
    {
        id: 1,
        name: 'Sony WH-1000XM5 Headphone',
        type: 'headphone',
        brand: 'sony',
        features: ['anc', 'transparencia'],
        connectivity: 'bluetooth',
        battery: '30h',
        price: 2299,
        oldPrice: 3299,
        rating: 4.9,
        reviews: 1234,
        emoji: '🎧',
        specs: ['ANC Premium', '30h Bateria', 'Conforto'],
        discount: 30
    },
    {
        id: 2,
        name: 'Apple AirPods Pro 2ª Geração',
        type: 'fone',
        brand: 'apple',
        features: ['anc', 'transparencia'],
        connectivity: 'bluetooth',
        battery: '6h',
        price: 1899,
        oldPrice: 2499,
        rating: 4.8,
        reviews: 2345,
        emoji: '🎧',
        specs: ['ANC Ativo', 'Modo Transparência', 'Spatial Audio'],
        discount: 24
    },
    {
        id: 3,
        name: 'Bose QuietComfort Ultra Headphones',
        type: 'headphone',
        brand: 'bose',
        features: ['anc'],
        connectivity: 'bluetooth',
        battery: '24h',
        price: 2599,
        oldPrice: 3699,
        rating: 4.8,
        reviews: 876,
        emoji: '🎧',
        specs: ['ANC Bose', '24h Bateria', 'Premium'],
        discount: 30
    },
    {
        id: 4,
        name: 'JBL Flip 6 Caixa Bluetooth',
        type: 'caixa',
        brand: 'jbl',
        features: ['passivo'],
        connectivity: 'bluetooth',
        battery: '12h',
        price: 599,
        oldPrice: 899,
        rating: 4.6,
        reviews: 1567,
        emoji: '🔊',
        specs: ['Portátil', 'IP67', 'Som Potente'],
        discount: 33
    },
    {
        id: 5,
        name: 'Marshall Stanmore III Caixa',
        type: 'caixa',
        brand: 'marshall',
        features: ['passivo'],
        connectivity: 'bluetooth',
        battery: '40h',
        price: 1299,
        oldPrice: 1899,
        rating: 4.7,
        reviews: 534,
        emoji: '🔊',
        specs: ['Estilo Clássico', 'Som Poderoso', 'Vintage'],
        discount: 32
    },
    {
        id: 6,
        name: 'Sennheiser Momentum 4 Wireless',
        type: 'headphone',
        brand: 'sennheiser',
        features: ['anc', 'passivo'],
        connectivity: 'bluetooth',
        battery: '60h',
        price: 1999,
        oldPrice: 2899,
        rating: 4.7,
        reviews: 712,
        emoji: '🎧',
        specs: ['60h Bateria', 'ANC', 'Conforto Premium'],
        discount: 31
    },
    {
        id: 7,
        name: 'Samsung Galaxy Buds2 Pro',
        type: 'fone',
        brand: 'sony',
        features: ['anc', 'transparencia'],
        connectivity: 'bluetooth',
        battery: '8h',
        price: 1299,
        oldPrice: 1899,
        rating: 4.6,
        reviews: 1023,
        emoji: '🎧',
        specs: ['ANC Ativo', 'IPX7', 'Som Imersivo'],
        discount: 32
    },
    {
        id: 8,
        name: 'LG SoundBar SN11RG',
        type: 'soundbar',
        brand: 'jbl',
        features: ['passivo'],
        connectivity: 'bluetooth',
        battery: '40h',
        price: 2999,
        oldPrice: 4299,
        rating: 4.8,
        reviews: 456,
        emoji: '📺',
        specs: ['7.1.4 Canais', 'Dolby Atmos', 'Premium'],
        discount: 30
    },
    {
        id: 9,
        name: 'Blue Yeti USB Microfone',
        type: 'microfone',
        brand: 'bose',
        features: ['passivo'],
        connectivity: 'usb-c',
        battery: 'n/a',
        price: 599,
        oldPrice: 899,
        rating: 4.7,
        reviews: 2134,
        emoji: '🎤',
        specs: ['Estúdio', 'USB Plug-n-Play', 'Qualidade Pro'],
        discount: 33
    },
    {
        id: 10,
        name: 'Sony WF-C700N Earbuds',
        type: 'fone',
        brand: 'sony',
        features: ['anc'],
        connectivity: 'bluetooth',
        battery: '8h',
        price: 799,
        oldPrice: 1199,
        rating: 4.5,
        reviews: 834,
        emoji: '🎧',
        specs: ['ANC', 'Leve', 'Acessível'],
        discount: 33
    },
    {
        id: 11,
        name: 'Beats Studio Pro Headphone',
        type: 'headphone',
        brand: 'apple',
        features: ['anc', 'transparencia'],
        connectivity: 'bluetooth',
        battery: '40h',
        price: 2199,
        oldPrice: 3299,
        rating: 4.7,
        reviews: 567,
        emoji: '🎧',
        specs: ['ANC Premium', '40h Bateria', 'Design Premium'],
        discount: 33
    },
    {
        id: 12,
        name: 'JBL Charge 5 Caixa Portátil',
        type: 'caixa',
        brand: 'jbl',
        features: ['passivo'],
        connectivity: 'bluetooth',
        battery: '20h',
        price: 899,
        oldPrice: 1299,
        rating: 4.6,
        reviews: 1456,
        emoji: '🔊',
        specs: ['IP67 Impermeável', '20h Bateria', 'Som Cristalino'],
        discount: 31
    },
    {
        id: 13,
        name: 'Sennheiser Momentum True Wireless 3',
        type: 'fone',
        brand: 'sennheiser',
        features: ['anc', 'transparencia'],
        connectivity: 'bluetooth',
        battery: '7h',
        price: 1599,
        oldPrice: 2299,
        rating: 4.7,
        reviews: 678,
        emoji: '🎧',
        specs: ['ANC Ativo', 'Som Premium', 'Conforto'],
        discount: 30
    },
    {
        id: 14,
        name: 'Bose SoundLink Mini Caixa',
        type: 'caixa',
        brand: 'bose',
        features: ['passivo'],
        connectivity: 'bluetooth',
        battery: '12h',
        price: 699,
        oldPrice: 999,
        rating: 4.6,
        reviews: 923,
        emoji: '🔊',
        specs: ['Compacta', 'Som Bose', 'Portátil'],
        discount: 30
    },
    {
        id: 15,
        name: 'Audio-Technica AT2020 Microfone',
        type: 'microfone',
        brand: 'marshall',
        features: ['passivo'],
        connectivity: '3.5mm',
        battery: 'n/a',
        price: 1199,
        oldPrice: 1699,
        rating: 4.8,
        reviews: 1234,
        emoji: '🎤',
        specs: ['Profissional', 'Cardioide', 'Estúdio'],
        discount: 29
    },
    {
        id: 16,
        name: 'Anker Soundcore Space Q45',
        type: 'headphone',
        brand: 'sony',
        features: ['anc'],
        connectivity: 'bluetooth',
        battery: '50h',
        price: 899,
        oldPrice: 1299,
        rating: 4.5,
        reviews: 1876,
        emoji: '🎧',
        specs: ['ANC', '50h Bateria', 'Acessível'],
        discount: 31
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
        brands: [],
        features: [],
        connectivity: '',
        battery: '',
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

        // Filtro de marca
        if (this.filters.brands.length > 0) {
            filtered = filtered.filter(p => this.filters.brands.includes(p.brand));
        }

        // Filtro de features
        if (this.filters.features.length > 0) {
            filtered = filtered.filter(p =>
                this.filters.features.some(f => p.features.includes(f))
            );
        }

        // Filtro de conectividade
        if (this.filters.connectivity) {
            filtered = filtered.filter(p => p.connectivity === this.filters.connectivity);
        }

        // Filtro de bateria
        if (this.filters.battery) {
            filtered = filtered.filter(p => p.battery === this.filters.battery);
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
            '0-500': [0, 500],
            '500-1500': [500, 1500],
            '1500-3500': [1500, 3500],
            '3500': [3500, Infinity]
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
    let filtered = FilterManager.applyFilters(AUDIO_DB);
    UIRenderer.renderProducts(filtered);

    // ── FILTRO DE PREÇO ──
    const priceFilter = document.getElementById('priceFilter');
    priceFilter.addEventListener('change', (e) => {
        FilterManager.filters.price = e.target.value;
        filtered = FilterManager.applyFilters(AUDIO_DB);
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
            filtered = FilterManager.applyFilters(AUDIO_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE MARCA ──
    const brandFilters = document.querySelectorAll('.brand-filter');
    brandFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            FilterManager.filters.brands = Array.from(brandFilters)
                .filter(f => f.checked)
                .map(f => f.value);
            filtered = FilterManager.applyFilters(AUDIO_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE FEATURES ──
    const featureFilters = document.querySelectorAll('.feature-filter');
    featureFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            FilterManager.filters.features = Array.from(featureFilters)
                .filter(f => f.checked)
                .map(f => f.value);
            filtered = FilterManager.applyFilters(AUDIO_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE CONECTIVIDADE ──
    const connectivityFilter = document.getElementById('connectivityFilter');
    connectivityFilter.addEventListener('change', (e) => {
        FilterManager.filters.connectivity = e.target.value;
        filtered = FilterManager.applyFilters(AUDIO_DB);
        UIRenderer.renderProducts(filtered);
        attachEventListeners();
    });

    // ── FILTRO DE BATERIA ──
    const batteryFilter = document.getElementById('batteryFilter');
    batteryFilter.addEventListener('change', (e) => {
        FilterManager.filters.battery = e.target.value;
        filtered = FilterManager.applyFilters(AUDIO_DB);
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
            filtered = FilterManager.applyFilters(AUDIO_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    }

    // ── LIMPAR FILTROS ──
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            FilterManager.filters = { price: '', types: [], brands: [], features: [], connectivity: '', battery: '', search: '' };
            priceFilter.value = '';
            connectivityFilter.value = '';
            batteryFilter.value = '';
            typeFilters.forEach(f => f.checked = false);
            brandFilters.forEach(f => f.checked = false);
            featureFilters.forEach(f => f.checked = false);
            searchInput.value = '';
            filtered = FilterManager.applyFilters(AUDIO_DB);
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
