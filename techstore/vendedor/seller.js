// ═══════════════════════════════════════════════════════════════════════════════
// SELLER.JS — Área do Vendedor - Simplified Seller Dashboard
// ═══════════════════════════════════════════════════════════════════════════════

// ─────────────────────────────────────────────────────────────────────────────
// ESTADO DA APLICAÇÃO
// ─────────────────────────────────────────────────────────────────────────────

const sellerState = {
  currentPage: 'products',
  theme: localStorage.getItem('sellerTheme') || 'light',
  seller: {
    name: 'João Silva',
    store: 'Minha Loja Tech',
    email: 'vendedor@techbuild.com',
  },
  products: [
    { id: 1, name: 'RTX 4090 24GB', stock: 5, price: 9999, sales: 23, status: 'active' },
    { id: 2, name: 'Intel i9-14900K', stock: 12, price: 5999, sales: 45, status: 'active' },
    { id: 3, name: 'Samsung 990 Pro 2TB', stock: 8, price: 1299, sales: 67, status: 'active' },
  ],
  orders: [
    { id: 'PED001', customer: 'Maria Santos', status: 'enviado', total: 15998, date: '2024-06-01' },
    { id: 'PED002', customer: 'Carlos Oliveira', status: 'entregue', total: 9999, date: '2024-05-30' },
    { id: 'PED003', customer: 'Ana Costa', status: 'pendente', total: 5999, date: '2024-06-02' },
  ],
  messages: [
    { id: 1, customer: 'João Silva', lastMessage: 'Qual é o prazo de entrega?', date: '10:30', unread: true },
    { id: 2, customer: 'Maria Santos', lastMessage: 'Produto recebido com sucesso!', date: '09:15', unread: false },
  ],
  currentChat: null,
};

// ─────────────────────────────────────────────────────────────────────────────
// INICIALIZAÇÃO
// ─────────────────────────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  initializeSeller();
  setupEventListeners();
  applyTheme(sellerState.theme);
  renderProductsTable();
});

function initializeSeller() {
  const saved = localStorage.getItem('sellerData');
  if (saved) {
    Object.assign(sellerState.seller, JSON.parse(saved));
  }
}

function setupEventListeners() {
  // Navegação Sidebar
  document.querySelectorAll('.seller-nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const page = e.currentTarget.dataset.page;
      navigateToPage(page);
    });
  });

  // Tema
  document.getElementById('sellerThemeBtn').addEventListener('click', toggleTheme);

  // Hamburger Menu
  document.getElementById('sellerHamburger').addEventListener('click', () => {
    document.getElementById('sellerSidebar').classList.toggle('open');
  });

  // Formulário de Produto
  document.getElementById('productForm')?.addEventListener('submit', handleProductSubmit);

  // Upload de Imagens
  const uploadArea = document.getElementById('uploadArea');
  if (uploadArea) {
    uploadArea.addEventListener('click', () => document.getElementById('imageInput').click());
    uploadArea.addEventListener('dragover', (e) => e.preventDefault());
    uploadArea.addEventListener('drop', handleImageDrop);
  }

  document.getElementById('imageInput')?.addEventListener('change', handleImageSelect);
}

// ─────────────────────────────────────────────────────────────────────────────
// NAVEGAÇÃO
// ─────────────────────────────────────────────────────────────────────────────

function navigateToPage(page) {
  if (page === 'logout') {
    if (confirm('Tem certeza que deseja sair?')) {
      window.location.href = '../index.html';
    }
    return;
  }

  sellerState.currentPage = page;

  // Esconder todas as páginas
  document.querySelectorAll('.seller-page').forEach(p => {
    p.classList.remove('active');
  });

  // Mostrar página selecionada
  const pageId = `${page}-page`;
  const pageElement = document.getElementById(pageId);
  if (pageElement) {
    pageElement.classList.add('active');
  }

  // Atualizar nav ativa
  document.querySelectorAll('.seller-nav-item').forEach(item => {
    item.classList.remove('active');
    if (item.dataset.page === page) {
      item.classList.add('active');
    }
  });

  // Fechar sidebar mobile
  document.getElementById('sellerSidebar').classList.remove('open');

  // Renderizar conteúdo específico
  if (page === 'products') renderProductsTable();
  if (page === 'orders') renderOrders();
  if (page === 'messages') renderMessagesList();
}

// ─────────────────────────────────────────────────────────────────────────────
// PRODUTOS
// ─────────────────────────────────────────────────────────────────────────────

function renderProductsTable() {
  const tbody = document.getElementById('productsTableBody');
  if (!tbody) return;

  tbody.innerHTML = '';

  sellerState.products.forEach(product => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.stock} un</td>
      <td>R$ ${product.price.toLocaleString('pt-BR')}</td>
      <td>${product.sales}</td>
      <td>
        <span style="padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: 700; background: rgba(34, 197, 94, 0.2); color: #22C55E;">
          ✓ Ativo
        </span>
      </td>
      <td>
        <button onclick="editProduct(${product.id})" style="background: none; border: none; cursor: pointer; font-size: 16px; margin-right: 8px;">✏️</button>
        <button onclick="deleteProduct(${product.id})" style="background: none; border: none; cursor: pointer; font-size: 16px;">🗑️</button>
      </td>
    `;
    tbody.appendChild(row);
  });
}

function editProduct(id) {
  showToast(`✏️ Editando produto #${id}`);
  navigateToPage('add-product');
}

function deleteProduct(id) {
  if (confirm('Tem certeza que deseja deletar este produto?')) {
    sellerState.products = sellerState.products.filter(p => p.id !== id);
    renderProductsTable();
    showToast('🗑️ Produto deletado!');
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// FORMULÁRIO DE PRODUTO
// ─────────────────────────────────────────────────────────────────────────────

function handleProductSubmit(e) {
  e.preventDefault();
  showToast('✅ Produto publicado com sucesso!');
  e.target.reset();
  document.getElementById('imagePreview').innerHTML = '';
  setTimeout(() => navigateToPage('products'), 1500);
}

function handleImageDrop(e) {
  e.preventDefault();
  const files = e.dataTransfer.files;
  handleImageFiles(files);
}

function handleImageSelect(e) {
  const files = e.target.files;
  handleImageFiles(files);
}

function handleImageFiles(files) {
  const preview = document.getElementById('imagePreview');
  preview.innerHTML = '';

  Array.from(files).forEach(file => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = document.createElement('img');
      img.src = e.target.result;
      preview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// PEDIDOS
// ─────────────────────────────────────────────────────────────────────────────

function renderOrders() {
  const list = document.getElementById('ordersList');
  if (!list) return;

  list.innerHTML = '';

  sellerState.orders.forEach(order => {
    const card = document.createElement('div');
    card.style.cssText = `
      background: var(--bg-secondary);
      border: 2px solid var(--border);
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 16px;
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 20px;
    `;

    const statusColor = {
      'pendente': '#F59E0B',
      'enviado': '#3B82F6',
      'entregue': '#22C55E',
    }[order.status];

    card.innerHTML = `
      <div>
        <div style="font-weight: 700; font-size: 14px; color: var(--text); margin-bottom: 8px;">
          ${order.id} — ${order.customer}
        </div>
        <div style="font-size: 12px; color: var(--text-muted); margin-bottom: 4px;">
          Data: ${order.date}
        </div>
        <div style="display: inline-block; padding: 4px 8px; border-radius: 4px; font-size: 11px; font-weight: 700; background: rgba(${statusColor}, 0.2); color: ${statusColor};">
          ${order.status.charAt(0).toUpperCase() + order.status.slice(1)}
        </div>
      </div>
      <div style="text-align: right;">
        <div style="font-size: 20px; font-weight: 800; color: var(--accent); margin-bottom: 8px;">
          R$ ${order.total.toLocaleString('pt-BR')}
        </div>
      </div>
    `;

    list.appendChild(card);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// MENSAGENS
// ─────────────────────────────────────────────────────────────────────────────

function renderMessagesList() {
  const list = document.getElementById('messagesList');
  if (!list) return;

  list.innerHTML = '';

  sellerState.messages.forEach(msg => {
    const item = document.createElement('div');
    item.style.cssText = `
      background: var(--bg-secondary);
      border: 2px solid var(--border);
      border-radius: 12px;
      padding: 16px;
      margin-bottom: 12px;
      cursor: pointer;
      transition: all 0.3s;
    `;
    item.onmouseover = () => item.style.borderColor = 'var(--accent)';
    item.onmouseout = () => item.style.borderColor = 'var(--border)';
    item.onclick = () => openChat(msg.id, msg.customer);

    item.innerHTML = `
      <div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
        <div style="font-weight: 700; color: var(--text);">${msg.customer}</div>
        <div style="font-size: 11px; color: var(--text-muted);">${msg.date}</div>
      </div>
      <div style="font-size: 13px; color: var(--text-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
        ${msg.lastMessage}
      </div>
    `;

    list.appendChild(item);
  });
}

function openChat(msgId, customer) {
  sellerState.currentChat = msgId;
  document.getElementById('messagesList').style.display = 'none';
  document.getElementById('messageChat').style.display = 'flex';
  document.getElementById('chatCustomer').textContent = customer;
  document.getElementById('chatBody').innerHTML = `
    <div style="padding: 16px; text-align: center; color: var(--text-muted); font-size: 13px;">
      Conversa com ${customer}
    </div>
  `;
}

function closeChat() {
  sellerState.currentChat = null;
  document.getElementById('messagesList').style.display = 'block';
  document.getElementById('messageChat').style.display = 'none';
}

function sendMessage() {
  const input = document.getElementById('messageInput');
  const message = input.value.trim();
  if (message) {
    const body = document.getElementById('chatBody');
    const msgDiv = document.createElement('div');
    msgDiv.style.cssText = 'padding: 8px 12px; background: var(--accent); color: white; border-radius: 8px; margin: 8px 0; text-align: right;';
    msgDiv.textContent = message;
    body.appendChild(msgDiv);
    input.value = '';
    showToast('✅ Mensagem enviada!');
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// CONFIGURAÇÕES
// ─────────────────────────────────────────────────────────────────────────────

function saveSettings() {
  showToast('💾 Configurações salvas com sucesso!');
  localStorage.setItem('sellerData', JSON.stringify(sellerState.seller));
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMA
// ─────────────────────────────────────────────────────────────────────────────

function toggleTheme() {
  const newTheme = sellerState.theme === 'light' ? 'dark' : 'light';
  sellerState.theme = newTheme;
  applyTheme(newTheme);
  localStorage.setItem('sellerTheme', newTheme);
}

function applyTheme(theme) {
  document.body.className = theme;
  const btn = document.getElementById('sellerThemeBtn');
  if (btn) {
    btn.textContent = theme === 'light' ? '🌙' : '☀️';
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// UTILITÁRIOS
// ─────────────────────────────────────────────────────────────────────────────

function showToast(message) {
  const toast = document.getElementById('toast');
  if (toast) {
    toast.textContent = message;
    toast.style.display = 'block';
    setTimeout(() => {
      toast.style.display = 'none';
    }, 3000);
  }
}
