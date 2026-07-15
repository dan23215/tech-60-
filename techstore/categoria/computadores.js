/* =====================================================
   computadores.js — TechBuild Store Computers
   ===================================================== */

// ── DADOS DE PRODUTOS (Computadores) ──
const COMPUTERS_DB = [
    {
        id: 1,
        name: 'MacBook Air M3 13" 16GB/512GB',
        brand: 'apple',
        type: 'notebook',
        processor: 'm3',
        ram: '16gb',
        price: 8649,
        oldPrice: 11999,
        rating: 4.9,
        reviews: 512,
        emoji: '💻',
        specs: ['M3', '16GB RAM', '512GB SSD'],
        discount: 28
    },
    {
        id: 2,
        name: 'Dell XPS 15 i7 32GB RTX 4060',
        brand: 'dell',
        type: 'notebook',
        processor: 'i7',
        ram: '32gb',
        price: 9999,
        oldPrice: 13999,
        rating: 4.8,
        reviews: 345,
        emoji: '💻',
        specs: ['i7-13700H', '32GB RAM', 'RTX 4060'],
        discount: 29
    },
    {
        id: 3,
        name: 'Lenovo ThinkPad X1 Carbon i5',
        brand: 'lenovo',
        type: 'notebook',
        processor: 'i5',
        ram: '16gb',
        price: 6499,
        oldPrice: 8999,
        rating: 4.7,
        reviews: 267,
        emoji: '💻',
        specs: ['i5-1335U', '16GB RAM', '512GB SSD'],
        discount: 28
    },
    {
        id: 4,
        name: 'ASUS ROG Zephyrus G14 RTX 4090',
        brand: 'asus',
        type: 'notebook',
        processor: 'i9',
        ram: '32gb',
        price: 14999,
        oldPrice: 19999,
        rating: 4.9,
        reviews: 423,
        emoji: '💻',
        specs: ['i9-13900H', '32GB RAM', 'RTX 4090'],
        discount: 25
    },
    {
        id: 5,
        name: 'NVIDIA RTX 4090 24GB GDDR6X',
        brand: 'nvidia',
        type: 'componente',
        processor: 'gpu',
        ram: '24gb',
        price: 9999,
        oldPrice: 12999,
        rating: 4.8,
        reviews: 234,
        emoji: '🖥️',
        specs: ['24GB VRAM', '5376 CUDA', '575W TDP'],
        discount: 23
    },
    {
        id: 6,
        name: 'Intel Core i9-14900K Processor',
        brand: 'intel',
        type: 'componente',
        processor: 'i9',
        ram: 'n/a',
        price: 2799,
        oldPrice: 3999,
        rating: 4.8,
        reviews: 423,
        emoji: '⚙️',
        specs: ['24 Cores', '5.8 GHz', 'LGA1700'],
        discount: 30
    },
    {
        id: 7,
        name: 'MacBook Pro 16" M3 Max 48GB',
        brand: 'apple',
        type: 'notebook',
        processor: 'm3',
        ram: '48gb',
        price: 17999,
        oldPrice: 23999,
        rating: 4.9,
        reviews: 567,
        emoji: '💻',
        specs: ['M3 Max', '48GB RAM', '1TB SSD'],
        discount: 25
    },
    {
        id: 8,
        name: 'Dell Alienware m18 RTX 4080',
        brand: 'dell',
        type: 'notebook',
        processor: 'i9',
        ram: '32gb',
        price: 12999,
        oldPrice: 17999,
        rating: 4.7,
        reviews: 289,
        emoji: '💻',
        specs: ['i9-13900HX', '32GB RAM', 'RTX 4080'],
        discount: 28
    },
    {
        id: 9,
        name: 'NVIDIA RTX 4070 Ti 12GB',
        brand: 'nvidia',
        type: 'componente',
        processor: 'gpu',
        ram: '12gb',
        price: 3249,
        oldPrice: 4999,
        rating: 4.8,
        reviews: 248,
        emoji: '🖥️',
        specs: ['12GB VRAM', '2880 CUDA', '285W TDP'],
        discount: 35
    },
    {
        id: 10,
        name: 'ASUS ProArt Display 32" 4K',
        brand: 'asus',
        type: 'monitor',
        processor: 'n/a',
        ram: 'n/a',
        price: 4999,
        oldPrice: 6999,
        rating: 4.7,
        reviews: 156,
        emoji: '🖥️',
        specs: ['4K 3840x2160', '32"', 'HDR'],
        discount: 29
    },
    {
        id: 11,
        name: 'Lenovo Legion Tower 5 RTX 4070',
        brand: 'lenovo',
        type: 'desktop',
        processor: 'i7',
        ram: '32gb',
        price: 7999,
        oldPrice: 10999,
        rating: 4.6,
        reviews: 178,
        emoji: '🖥️',
        specs: ['i7-13700', '32GB RAM', 'RTX 4070'],
        discount: 27
    },
    {
        id: 12,
        name: 'Intel Core i7-13700K Processor',
        brand: 'intel',
        type: 'componente',
        processor: 'i7',
        ram: 'n/a',
        price: 1899,
        oldPrice: 2699,
        rating: 4.7,
        reviews: 367,
        emoji: '⚙️',
        specs: ['16 Cores', '5.4 GHz', 'LGA1700'],
        discount: 30
    },
    {
        id: 13,
        name: 'Dell UltraSharp 27" 4K USB-C',
        brand: 'dell',
        type: 'monitor',
        processor: 'n/a',
        ram: 'n/a',
        price: 2299,
        oldPrice: 3299,
        rating: 4.8,
        reviews: 234,
        emoji: '🖥️',
        specs: ['4K 3840x2160', '27"', 'USB-C 90W'],
        discount: 30
    },
    {
        id: 14,
        name: 'ASUS TUF Gaming Desktop RTX 4060',
        brand: 'asus',
        type: 'desktop',
        processor: 'i5',
        ram: '16gb',
        price: 4499,
        oldPrice: 5999,
        rating: 4.5,
        reviews: 145,
        emoji: '🖥️',
        specs: ['i5-13400', '16GB RAM', 'RTX 4060'],
        discount: 25
    },
    {
        id: 15,
        name: 'NVIDIA RTX 4060 8GB GDDR6',
        brand: 'nvidia',
        type: 'componente',
        processor: 'gpu',
        ram: '8gb',
        price: 1299,
        oldPrice: 1899,
        rating: 4.6,
        reviews: 189,
        emoji: '🖥️',
        specs: ['8GB VRAM', '1792 CUDA', '115W TDP'],
        discount: 32
    },
    {
        id: 16,
        name: 'LG UltraWide 34" 3440x1440 144Hz',
        brand: 'lg',
        type: 'monitor',
        processor: 'n/a',
        ram: 'n/a',
        price: 3499,
        oldPrice: 4999,
        rating: 4.7,
        reviews: 212,
        emoji: '🖥️',
        specs: ['34" Ultrawide', '144Hz', 'Curved'],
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
        processor: '',
        ram: '',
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

        // Filtro de processador
        if (this.filters.processor) {
            filtered = filtered.filter(p => p.processor === this.filters.processor);
        }

        // Filtro de RAM
        if (this.filters.ram) {
            filtered = filtered.filter(p => p.ram === this.filters.ram);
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
            '0-3000': [0, 3000],
            '3000-7000': [3000, 7000],
            '7000-12000': [7000, 12000],
            '12000': [12000, Infinity]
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
    let filtered = FilterManager.applyFilters(COMPUTERS_DB);
    UIRenderer.renderProducts(filtered);

    // ── FILTRO DE PREÇO ──
    const priceFilter = document.getElementById('priceFilter');
    priceFilter.addEventListener('change', (e) => {
        FilterManager.filters.price = e.target.value;
        filtered = FilterManager.applyFilters(COMPUTERS_DB);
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
            filtered = FilterManager.applyFilters(COMPUTERS_DB);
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
            filtered = FilterManager.applyFilters(COMPUTERS_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    });

    // ── FILTRO DE PROCESSADOR ──
    const processorFilter = document.getElementById('processorFilter');
    processorFilter.addEventListener('change', (e) => {
        FilterManager.filters.processor = e.target.value;
        filtered = FilterManager.applyFilters(COMPUTERS_DB);
        UIRenderer.renderProducts(filtered);
        attachEventListeners();
    });

    // ── FILTRO DE RAM ──
    const ramFilter = document.getElementById('ramFilter');
    ramFilter.addEventListener('change', (e) => {
        FilterManager.filters.ram = e.target.value;
        filtered = FilterManager.applyFilters(COMPUTERS_DB);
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
            filtered = FilterManager.applyFilters(COMPUTERS_DB);
            UIRenderer.renderProducts(filtered);
            attachEventListeners();
        });
    }

    // ── LIMPAR FILTROS ──
    const clearFiltersBtn = document.getElementById('clearFilters');
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            FilterManager.filters = { price: '', types: [], brands: [], processor: '', ram: '', search: '' };
            priceFilter.value = '';
            processorFilter.value = '';
            ramFilter.value = '';
            typeFilters.forEach(f => f.checked = false);
            brandFilters.forEach(f => f.checked = false);
            searchInput.value = '';
            filtered = FilterManager.applyFilters(COMPUTERS_DB);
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
