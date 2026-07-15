/* =====================================================
   smartphones.js — TechBuild Store Smartphones
   ===================================================== */

// ── DADOS DE PRODUTOS (Smartphones) ──
const SMARTPHONES_DB = [
    {
        id: 1,
        name: 'iPhone 15 Pro Max 256GB',
        brand: 'apple',
        storage: '256gb',
        ram: '8gb',
        camera: '48mp',
        price: 7999,
        oldPrice: 10999,
        rating: 4.9,
        reviews: 1234,
        emoji: '📱',
        specs: ['A17 Pro', '256GB', 'Titanium'],
        discount: 27
    },
    {
        id: 2,
        name: 'Samsung Galaxy S24 Ultra 512GB',
        brand: 'samsung',
        storage: '512gb',
        ram: '12gb',
        camera: '200mp',
        price: 7499,
        oldPrice: 9999,
        rating: 4.8,
        reviews: 892,
        emoji: '📱',
        specs: ['Snapdragon 8 Gen 3', '512GB', 'S Pen'],
        discount: 25
    },
    {
        id: 3,
        name: 'Google Pixel 8 Pro 256GB',
        brand: 'google',
        storage: '256gb',
        ram: '12gb',
        camera: '50mp',
        price: 4999,
        oldPrice: 6999,
        rating: 4.7,
        reviews: 567,
        emoji: '📱',
        specs: ['Tensor G3', '256GB', 'Magic Eraser'],
        discount: 29
    },
    {
        id: 4,
        name: 'iPhone 15 128GB',
        brand: 'apple',
        storage: '128gb',
        ram: '6gb',
        camera: '48mp',
        price: 4999,
        oldPrice: 6999,
        rating: 4.8,
        reviews: 1567,
        emoji: '📱',
        specs: ['A17', '128GB', 'USB-C'],
        discount: 29
    },
    {
        id: 5,
        name: 'Samsung Galaxy S24 256GB',
        brand: 'samsung',
        storage: '256gb',
        ram: '8gb',
        camera: '50mp',
        price: 3999,
        oldPrice: 5499,
        rating: 4.7,
        reviews: 734,
        emoji: '📱',
        specs: ['Snapdragon 8 Gen 3', '256GB', 'Vision Booster'],
        discount: 27
    },
    {
        id: 6,
        name: 'Xiaomi 14 Ultra 512GB',
        brand: 'xiaomi',
        storage: '512gb',
        ram: '16gb',
        camera: '50mp',
        price: 5999,
        oldPrice: 8299,
        rating: 4.6,
        reviews: 456,
        emoji: '📱',
        specs: ['Snapdragon 8 Gen 3', '512GB', 'Leica Optics'],
        discount: 28
    },
    {
        id: 7,
        name: 'Google Pixel 8 128GB',
        brand: 'google',
        storage: '128gb',
        ram: '8gb',
        camera: '50mp',
        price: 3499,
        oldPrice: 4999,
        rating: 4.6,
        reviews: 423,
        emoji: '📱',
        specs: ['Tensor G3', '128GB', 'Best Take'],
        discount: 30
    },
    {
        id: 8,
        name: 'Motorola Edge 50 Pro 512GB',
        brand: 'motorola',
        storage: '512gb',
        ram: '12gb',
        camera: '50mp',
        price: 3299,
        oldPrice: 4699,
        rating: 4.5,
        reviews: 345,
        emoji: '📱',
        specs: ['Snapdragon 8 Gen 3', '512GB', 'Hasselblad'],
        discount: 30
    },
    {
        id: 9,
        name: 'Samsung Galaxy Z Fold 6 512GB',
        brand: 'samsung',
        storage: '512gb',
        ram: '12gb',
        camera: '50mp',
        price: 8999,
        oldPrice: 11999,
        rating: 4.7,
        reviews: 289,
        emoji: '📱',
        specs: ['Snapdragon 8 Gen 3', 'Dobrável', 'Flex'],
        discount: 25
    },
    {
        id: 10,
        name: 'iPhone 15 Pro 512GB',
        brand: 'apple',
        storage: '512gb',
        ram: '8gb',
        camera: '48mp',
        price: 6999,
        oldPrice: 9999,
        rating: 4.9,
        reviews: 1023,
        emoji: '📱',
        specs: ['A17 Pro', '512GB', 'Titânio'],
        discount: 30
    },
    {
        id: 11,
        name: 'Xiaomi 14 256GB',
        brand: 'xiaomi',
        storage: '256gb',
        ram: '12gb',
        camera: '50mp',
        price: 3999,
        oldPrice: 5499,
        rating: 4.6,
        reviews: 378,
        emoji: '📱',
        specs: ['Snapdragon 8 Gen 3', '256GB', 'Leica'],
        discount: 27
    },
    {
        id: 12,
        name: 'Google Pixel 8a 128GB',
        brand: 'google',
        storage: '128gb',
        ram: '8gb',
        camera: '64mp',
        price: 2299,
        oldPrice: 3299,
        rating: 4.5,
        reviews: 234,
        emoji: '📱',
        specs: ['Tensor G3', '128GB', 'Acessível'],
        discount: 30
    },
    {
        id: 13,
        name: 'Samsung Galaxy A55 256GB',
        brand: 'samsung',
        storage: '256gb',
        ram: '8gb',
        camera: '50mp',
        price: 2499,
        oldPrice: 3499,
        rating: 4.4,
        reviews: 267,
        emoji: '📱',
        specs: ['Exynos 1380', '256GB', 'Durável'],
        discount: 29
    },
    {
        id: 14,
        name: 'Motorola Edge 50 256GB',
        brand: 'motorola',
        storage: '256gb',
        ram: '8gb',
        camera: '50mp',
        price: 2299,
        oldPrice: 3299,
        rating: 4.4,
        reviews: 189,
        emoji: '📱',
        specs: ['Snapdragon 7 Gen 3', '256GB', 'Puro Android'],
        discount: 30
    },
    {
        id: 15,
        name: 'iPhone 14 Pro 256GB',
        brand: 'apple',
        storage: '256gb',
        ram: '6gb',
        camera: '48mp',
        price: 5499,
        oldPrice: 7999,
        rating: 4.8,
        reviews: 834,
        emoji: '📱',
        specs: ['A16 Bionic', '256GB', 'Dinâmico'],
        discount: 31
    },
    {
        id: 16,
        name: 'Samsung Galaxy S24 FE 128GB',
        brand: 'samsung',
        storage: '128gb',
        ram: '6gb',
        camera: '50mp',
        price: 1999,
        oldPrice: 2999,
        rating: 4.3,
        reviews: 156,
        emoji: '📱',
        specs: ['Exynos 1280', '128GB', 'Acessível'],
        discount: 33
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
        storage: [],
        ram: '',
        camera: '',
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

        // Filtro de armazenamento
        if (this.filters.storage.length > 0) {
            filtered = filtered.filter(p => this.filters.storage.includes(p.storage));
        }

        // Filtro de RAM
        if (this.filters.ram) {
            filtered = filtered.filter(p => p.ram === this.filters.ram);
        }

        // Filtro de câmera
        if (this.filters.camera) {
            filtered = filtered.filter(p => p.camera === this.filters.camera);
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
            '0-1500': [0, 1500],
            '1500-3000': [1500, 3000],
            '3000-6000': [3000, 6000],
            '6000': [6000, Infinity]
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
    let filtered = FilterManager.applyFilters(SMARTPHONES_DB);
    UIRenderer.renderProducts(filtered);

    // ── FILTRO DE PREÇO ──
    const priceFilter = document.getElementById('priceFilter');
    priceFilter.addEventListener('change', (e) => {
        FilterManager.filters.price = e.target.value;
        filtered = FilterManager.applyFilters(SMARTPHONES_DB);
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
            filtered = FilterManager.applyFilters(SMARTPHONES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE ARMAZENAMENTO ──
    const storageFilters = document.querySelectorAll('.storage-filter');
    storageFilters.forEach(filter => {
        filter.addEventListener('change', () => {
            FilterManager.filters.storage = Array.from(storageFilters)
                .filter(f => f.checked)
                .map(f => f.value);
            filtered = FilterManager.applyFilters(SMARTPHONES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE RAM ──
    const ramFilter = document.getElementById('ramFilter');
    ramFilter.addEventListener('change', (e) => {
        FilterManager.filters.ram = e.target.value;
        filtered = FilterManager.applyFilters(SMARTPHONES_DB);
        UIRenderer.renderProducts(filtered);
        attachEventListeners();
    });

    // ── FILTRO DE CÂMERA ──
    const cameraFilter = document.getElementById('cameraFilter');
    cameraFilter.addEventListener('change', (e) => {
        FilterManager.filters.camera = e.target.value;
        filtered = FilterManager.applyFilters(SMARTPHONES_DB);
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
            filtered = FilterManager.applyFilters(SMARTPHONES_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    }

    // ── LIMPAR FILTROS ──
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            FilterManager.filters = { price: '', brands: [], storage: [], ram: '', camera: '', search: '' };
            priceFilter.value = '';
            ramFilter.value = '';
            cameraFilter.value = '';
            brandFilters.forEach(f => f.checked = false);
            storageFilters.forEach(f => f.checked = false);
            searchInput.value = '';
            filtered = FilterManager.applyFilters(SMARTPHONES_DB);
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
