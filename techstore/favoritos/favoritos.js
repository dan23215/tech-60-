/* =====================================================
   favoritos.js — TechBuild Store Favorites Management
   ===================================================== */

// ── DADOS DE PRODUTOS (Mock Data) ──
const PRODUCTS_DB = [
    {
        id: 1,
        name: 'Placa de Vídeo NVIDIA RTX 4070 Ti 12GB',
        category: 'computadores',
        price: 3249,
        oldPrice: 4999,
        rating: 4.8,
        reviews: 248,
        emoji: '🖥️',
        discount: 35
    },
    {
        id: 2,
        name: 'MacBook Air M3 13" 16GB RAM 512GB SSD',
        category: 'computadores',
        price: 8649,
        oldPrice: 11999,
        rating: 4.9,
        reviews: 512,
        emoji: '💻',
        discount: 28
    },
    {
        id: 3,
        name: 'Samsung Galaxy S25 Ultra 256GB',
        category: 'smartphones',
        price: 6079,
        oldPrice: 7799,
        rating: 4.7,
        reviews: 384,
        emoji: '📱',
        discount: 22
    },
    {
        id: 4,
        name: 'Apple AirPods Pro 3ª Geração',
        category: 'audio',
        price: 1379,
        oldPrice: 2299,
        rating: 4.9,
        reviews: 921,
        emoji: '🎧',
        discount: 40
    },
    {
        id: 5,
        name: 'PlayStation 5 Pro 1TB',
        category: 'games',
        price: 4299,
        oldPrice: 5999,
        rating: 4.8,
        reviews: 756,
        emoji: '🎮',
        discount: 28
    },
    {
        id: 6,
        name: 'DJI Mavic 3 Pro 4K Drone',
        category: 'drones',
        price: 5999,
        oldPrice: 8499,
        rating: 4.6,
        reviews: 189,
        emoji: '🚁',
        discount: 29
    },
    {
        id: 7,
        name: 'Echo Dot 5ª Geração com Alexa',
        category: 'casa',
        price: 349,
        oldPrice: 549,
        rating: 4.5,
        reviews: 1203,
        emoji: '🔊',
        discount: 36
    },
    {
        id: 8,
        name: 'Xbox Series X 1TB',
        category: 'games',
        price: 4999,
        oldPrice: 6999,
        rating: 4.7,
        reviews: 634,
        emoji: '🎮',
        discount: 29
    },
    {
        id: 9,
        name: 'Sony WH-1000XM6 Headphones',
        category: 'audio',
        price: 1899,
        oldPrice: 2999,
        rating: 4.9,
        reviews: 876,
        emoji: '🎧',
        discount: 37
    },
    {
        id: 10,
        name: 'Google Pixel 8 Pro 256GB',
        category: 'smartphones',
        price: 5299,
        oldPrice: 6999,
        rating: 4.6,
        reviews: 445,
        emoji: '📱',
        discount: 24
    },
    {
        id: 11,
        name: 'Philips Hue Smart Lights Kit',
        category: 'casa',
        price: 799,
        oldPrice: 1299,
        rating: 4.7,
        reviews: 567,
        emoji: '💡',
        discount: 38
    },
    {
        id: 12,
        name: 'Intel Core i9-14900K Processor',
        category: 'computadores',
        price: 2799,
        oldPrice: 3999,
        rating: 4.8,
        reviews: 423,
        emoji: '⚙️',
        discount: 30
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

    add(productId) {
        const favorites = this.load();
        if (!favorites.includes(productId)) {
            favorites.push(productId);
            this.save(favorites);
            return true;
        }
        return false;
    },

    remove(productId) {
        const favorites = this.load();
        const index = favorites.indexOf(productId);
        if (index > -1) {
            favorites.splice(index, 1);
            this.save(favorites);
            return true;
        }
        return false;
    },

    isFavorite(productId) {
        return this.load().includes(productId);
    },

    getAll() {
        const favorites = this.load();
        return PRODUCTS_DB.filter(p => favorites.includes(p.id));
    }
};

// ── RENDERIZADOR DE UI ──
const UIRenderer = {
    renderProducts(products) {
        const grid = document.getElementById('productsGrid');
        const emptyState = document.getElementById('emptyState');
        const productsSection = document.getElementById('productsSection');

        if (products.length === 0) {
            grid.innerHTML = '';
            emptyState.style.display = 'block';
            productsSection.style.display = 'none';
            return;
        }

        emptyState.style.display = 'none';
        productsSection.style.display = 'block';

        grid.innerHTML = products.map(product => `
            <div class="product-card" data-id="${product.id}">
                <div class="product-image">
                    ${product.emoji}
                    ${product.discount ? `<span class="product-badge">-${product.discount}%</span>` : ''}
                </div>
                <div class="product-info">
                    <span class="product-category">${this.getCategoryLabel(product.category)}</span>
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-rating">⭐ ${product.rating} (${product.reviews})</div>
                    <div class="product-price">R$ ${product.price.toLocaleString('pt-BR')}</div>
                    <div class="product-actions">
                        <button class="btn-add-cart" data-id="${product.id}">🛒 Adicionar</button>
                        <button class="btn-remove-fav" data-id="${product.id}">❤️</button>
                    </div>
                </div>
            </div>
        `).join('');

        this.updateStats();
    },

    getCategoryLabel(category) {
        const labels = {
            'computadores': '💻 Computadores',
            'smartphones': '📱 Smartphones',
            'games': '🎮 Games',
            'audio': '🎧 Áudio',
            'drones': '🚁 Drones',
            'casa': '🏠 Casa Inteligente'
        };
        return labels[category] || category;
    },

    updateStats() {
        const totalFavs = document.getElementById('totalFavs');
        if (totalFavs) {
            totalFavs.innerText = FavoritesManager.load().length;
        }
    }
};

// ── FILTROS ──
const FilterManager = {
    currentFilters: {
        category: '',
        price: '',
        sort: 'recent'
    },

    applyFilters(products) {
        let filtered = [...products];

        // Filtro de categoria
        if (this.currentFilters.category) {
            filtered = filtered.filter(p => p.category === this.currentFilters.category);
        }

        // Filtro de preço
        if (this.currentFilters.price) {
            const [min, max] = this.getPriceRange(this.currentFilters.price);
            filtered = filtered.filter(p => p.price >= min && (max === Infinity ? true : p.price <= max));
        }

        // Ordenação
        filtered.sort((a, b) => {
            switch (this.currentFilters.sort) {
                case 'price-asc':
                    return a.price - b.price;
                case 'price-desc':
                    return b.price - a.price;
                case 'rating':
                    return b.rating - a.rating;
                default:
                    return 0;
            }
        });

        return filtered;
    },

    getPriceRange(range) {
        const ranges = {
            '0-1000': [0, 1000],
            '1000-5000': [1000, 5000],
            '5000-10000': [5000, 10000],
            '10000': [10000, Infinity]
        };
        return ranges[range] || [0, Infinity];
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
    // Renderizar favoritos iniciais
    const favorites = FavoritesManager.getAll();
    const filtered = FilterManager.applyFilters(favorites);
    UIRenderer.renderProducts(filtered);

    // ── FILTROS ──
    const categoryFilter = document.getElementById('categoryFilter');
    const priceFilter = document.getElementById('priceFilter');
    const sortFilter = document.getElementById('sortFilter');
    const clearFiltersBtn = document.getElementById('clearFilters');

    function updateDisplay() {
        const favorites = FavoritesManager.getAll();
        const filtered = FilterManager.applyFilters(favorites);
        UIRenderer.renderProducts(filtered);
        attachEventListeners();
    }

    categoryFilter.addEventListener('change', (e) => {
        FilterManager.currentFilters.category = e.target.value;
        updateDisplay();
    });

    priceFilter.addEventListener('change', (e) => {
        FilterManager.currentFilters.price = e.target.value;
        updateDisplay();
    });

    sortFilter.addEventListener('change', (e) => {
        FilterManager.currentFilters.sort = e.target.value;
        updateDisplay();
    });

    clearFiltersBtn.addEventListener('click', () => {
        categoryFilter.value = '';
        priceFilter.value = '';
        sortFilter.value = 'recent';
        FilterManager.currentFilters = { category: '', price: '', sort: 'recent' };
        updateDisplay();
        showToast('🔄 Filtros limpos!');
    });

    // ── BUSCA ──
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const favorites = FavoritesManager.getAll();
            const filtered = favorites.filter(p =>
                p.name.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query)
            );
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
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
        // Adicionar ao carrinho
        document.querySelectorAll('.btn-add-cart').forEach(btn => {
            btn.addEventListener('click', () => {
                showToast('🛒 Produto adicionado ao carrinho!');
            });
        });

        // Remover dos favoritos
        document.querySelectorAll('.btn-remove-fav').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(btn.dataset.id);
                const card = btn.closest('.product-card');
                
                FavoritesManager.remove(productId);
                card.classList.add('removing');
                
                setTimeout(() => {
                    updateDisplay();
                    showToast('💔 Removido dos favoritos.');
                }, 300);
            });
        });
    }

    attachEventListeners();
});
