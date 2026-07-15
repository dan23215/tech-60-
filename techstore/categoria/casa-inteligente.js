/* =====================================================
   casa-inteligente.js — TechBuild Store Smart Home
   ===================================================== */

// ── DADOS DE PRODUTOS (Casa Inteligente) ──
const SMART_HOME_DB = [
    {
        id: 1,
        name: 'Philips Hue White Starter Kit',
        brand: 'philips',
        type: 'iluminacao',
        connectivity: 'zigbee',
        price: 599,
        oldPrice: 799,
        rating: 4.8,
        reviews: 456,
        emoji: '💡',
        specs: ['3 Lâmpadas', 'Dimmer', 'Automação'],
        discount: 25
    },
    {
        id: 2,
        name: 'Amazon Echo Dot 5ª Geração',
        brand: 'amazon',
        type: 'assistente',
        connectivity: 'wifi',
        price: 349,
        oldPrice: 549,
        rating: 4.7,
        reviews: 1203,
        emoji: '🔊',
        specs: ['Alexa', 'Som Premium', 'Smart Home'],
        discount: 36
    },
    {
        id: 3,
        name: 'Google Nest Mini',
        brand: 'google',
        type: 'assistente',
        connectivity: 'wifi',
        price: 299,
        oldPrice: 499,
        rating: 4.6,
        reviews: 892,
        emoji: '🎤',
        specs: ['Google Assistant', 'Compacto', 'Controle'],
        discount: 40
    },
    {
        id: 4,
        name: 'TP-Link Kasa Smart Plug',
        brand: 'TP-Link',
        type: 'energia',
        connectivity: 'wifi',
        price: 89,
        oldPrice: 149,
        rating: 4.5,
        reviews: 567,
        emoji: '🔌',
        specs: ['Controle Remoto', 'Economia', 'App'],
        discount: 40
    },
    {
        id: 5,
        name: 'Wyze Cam v3 Indoor',
        brand: 'wyze',
        type: 'seguranca',
        connectivity: 'wifi',
        price: 199,
        oldPrice: 349,
        rating: 4.4,
        reviews: 734,
        emoji: '📹',
        specs: ['1080p', 'Visão Noturna', 'Áudio'],
        discount: 43
    },
    {
        id: 6,
        name: 'Philips Hue Motion Sensor',
        brand: 'philips',
        type: 'iluminacao',
        connectivity: 'zigbee',
        price: 249,
        oldPrice: 399,
        rating: 4.6,
        reviews: 345,
        emoji: '🚨',
        specs: ['Sensor PIR', 'Automação', 'Wireless'],
        discount: 38
    },
    {
        id: 7,
        name: 'Amazon Echo Show 5',
        brand: 'amazon',
        type: 'assistente',
        connectivity: 'wifi',
        price: 449,
        oldPrice: 699,
        rating: 4.7,
        reviews: 678,
        emoji: '📺',
        specs: ['Tela 5"', 'Alexa', 'Câmera'],
        discount: 36
    },
    {
        id: 8,
        name: 'TP-Link Kasa Smart Bulb',
        brand: 'TP-Link',
        type: 'iluminacao',
        connectivity: 'wifi',
        price: 129,
        oldPrice: 199,
        rating: 4.5,
        reviews: 423,
        emoji: '💡',
        specs: ['16M Cores', 'Dimmer', 'Agendamento'],
        discount: 35
    },
    {
        id: 9,
        name: 'Wyze Video Doorbell',
        brand: 'wyze',
        type: 'seguranca',
        connectivity: 'wifi',
        price: 599,
        oldPrice: 899,
        rating: 4.6,
        reviews: 512,
        emoji: '🚪',
        specs: ['1080p', 'Áudio Bidirecional', 'Noturna'],
        discount: 33
    },
    {
        id: 10,
        name: 'Google Nest Thermostat',
        brand: 'google',
        type: 'climatizacao',
        connectivity: 'wifi',
        price: 1299,
        oldPrice: 1799,
        rating: 4.8,
        reviews: 456,
        emoji: '🌡️',
        specs: ['Economia 10%', 'IA', 'Controle Remoto'],
        discount: 28
    },
    {
        id: 11,
        name: 'Philips Hue Bridge',
        brand: 'philips',
        type: 'iluminacao',
        connectivity: 'zigbee',
        price: 199,
        oldPrice: 299,
        rating: 4.7,
        reviews: 289,
        emoji: '🌉',
        specs: ['Hub Central', 'Automação', 'Segurança'],
        discount: 33
    },
    {
        id: 12,
        name: 'Amazon Fire TV Stick 4K',
        brand: 'amazon',
        type: 'assistente',
        connectivity: 'wifi',
        price: 349,
        oldPrice: 499,
        rating: 4.6,
        reviews: 834,
        emoji: '📺',
        specs: ['4K', 'Alexa Voice', 'Streaming'],
        discount: 30
    },
    {
        id: 13,
        name: 'Wyze Smart Lock',
        brand: 'wyze',
        type: 'seguranca',
        connectivity: 'bluetooth',
        price: 799,
        oldPrice: 1199,
        rating: 4.5,
        reviews: 378,
        emoji: '🔐',
        specs: ['Biometria', 'Código', 'App Control'],
        discount: 33
    },
    {
        id: 14,
        name: 'TP-Link Kasa Smart Switch',
        brand: 'TP-Link',
        type: 'energia',
        connectivity: 'wifi',
        price: 149,
        oldPrice: 249,
        rating: 4.4,
        reviews: 267,
        emoji: '⚡',
        specs: ['Controle Luz', 'Automação', 'Compatível'],
        discount: 40
    },
    {
        id: 15,
        name: 'Google Nest Cam',
        brand: 'google',
        type: 'seguranca',
        connectivity: 'wifi',
        price: 1299,
        oldPrice: 1799,
        rating: 4.7,
        reviews: 445,
        emoji: '📷',
        specs: ['4K', 'IA', 'Visão Noturna'],
        discount: 28
    },
    {
        id: 16,
        name: 'Philips Hue Go Portable',
        brand: 'philips',
        type: 'iluminacao',
        connectivity: 'bluetooth',
        price: 449,
        oldPrice: 699,
        rating: 4.6,
        reviews: 234,
        emoji: '🎨',
        specs: ['Portátil', '16M Cores', 'Bateria'],
        discount: 36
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
        types: [],
        connectivity: [],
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

        // Filtro de tipo
        if (this.filters.types.length > 0) {
            filtered = filtered.filter(p => this.filters.types.includes(p.type));
        }

        // Filtro de conectividade
        if (this.filters.connectivity.length > 0) {
            filtered = filtered.filter(p => this.filters.connectivity.includes(p.connectivity));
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
            '1500-3000': [1500, 3000],
            '3000': [3000, Infinity]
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
    let filtered = FilterManager.applyFilters(SMART_HOME_DB);
    UIRenderer.renderProducts(filtered);

    // ── FILTRO DE PREÇO ──
    const priceFilter = document.getElementById('priceFilter');
    priceFilter.addEventListener('change', (e) => {
        FilterManager.filters.price = e.target.value;
        filtered = FilterManager.applyFilters(SMART_HOME_DB);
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
            filtered = FilterManager.applyFilters(SMART_HOME_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE TIPO ──
    const typeFilters = document.querySelectorAll('.type-filter');
    typeFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            FilterManager.filters.types = Array.from(typeFilters)
                .filter(f => f.checked)
                .map(f => f.value);
            filtered = FilterManager.applyFilters(SMART_HOME_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE CONECTIVIDADE ──
    const connectivityFilters = document.querySelectorAll('.connectivity-filter');
    connectivityFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            FilterManager.filters.connectivity = Array.from(connectivityFilters)
                .filter(f => f.checked)
                .map(f => f.value);
            filtered = FilterManager.applyFilters(SMART_HOME_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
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
            filtered = FilterManager.applyFilters(SMART_HOME_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    }

    // ── LIMPAR FILTROS ──
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            FilterManager.filters = { price: '', brands: [], types: [], connectivity: [], search: '' };
            priceFilter.value = '';
            brandFilters.forEach(f => f.checked = false);
            typeFilters.forEach(f => f.checked = false);
            connectivityFilters.forEach(f => f.checked = false);
            searchInput.value = '';
            filtered = FilterManager.applyFilters(SMART_HOME_DB);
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
