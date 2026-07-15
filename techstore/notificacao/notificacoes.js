/* =====================================================
   notificacoes.js — TechBuild Store Notifications
   ===================================================== */

// ── DADOS DE NOTIFICAÇÕES (Mock Data) ──
const NOTIFICATIONS_DB = [
    {
        id: 1,
        type: 'pedidos',
        icon: '📦',
        title: 'Pedido Confirmado',
        message: 'Seu pedido #12345 foi confirmado e será enviado em breve.',
        time: 'Há 2 horas',
        read: false,
        action: 'Rastrear'
    },
    {
        id: 2,
        type: 'ofertas',
        icon: '⚡',
        title: 'Oferta Relâmpago Ativa',
        message: 'RTX 4090 com 40% de desconto! Aproveite enquanto estiver disponível.',
        time: 'Há 4 horas',
        read: false,
        action: 'Ver Oferta'
    },
    {
        id: 3,
        type: 'pedidos',
        icon: '📮',
        title: 'Pedido Enviado',
        message: 'Seu pedido #12344 saiu para entrega. Código de rastreamento: BR123456789',
        time: 'Há 1 dia',
        read: true,
        action: 'Rastrear'
    },
    {
        id: 4,
        type: 'seguranca',
        icon: '🔒',
        title: 'Novo Login Detectado',
        message: 'Sua conta foi acessada de um novo dispositivo em São Paulo, SP.',
        time: 'Há 2 dias',
        read: true,
        action: 'Revisar'
    },
    {
        id: 5,
        type: 'ofertas',
        icon: '🎁',
        title: 'Cupom Exclusivo Disponível',
        message: 'Você recebeu um cupom de R$ 50 de desconto! Use: TECH50',
        time: 'Há 2 dias',
        read: true,
        action: 'Usar'
    },
    {
        id: 6,
        type: 'sistema',
        icon: '✅',
        title: 'Perfil Atualizado',
        message: 'Suas informações de perfil foram atualizadas com sucesso.',
        time: 'Há 3 dias',
        read: true,
        action: 'Ver'
    },
    {
        id: 7,
        type: 'pedidos',
        icon: '🎉',
        title: 'Pedido Entregue',
        message: 'Seu pedido #12343 foi entregue com sucesso! Avalie sua compra.',
        time: 'Há 5 dias',
        read: true,
        action: 'Avaliar'
    },
    {
        id: 8,
        type: 'ofertas',
        icon: '💰',
        title: 'Cashback Disponível',
        message: 'Você ganhou R$ 25 de cashback na sua última compra!',
        time: 'Há 1 semana',
        read: true,
        action: 'Resgatar'
    }
];

// ── GERENCIADOR DE NOTIFICAÇÕES ──
const NotificationsManager = {
    storageKey: 'techbuild-notifications',

    load() {
        const stored = localStorage.getItem(this.storageKey);
        if (stored) {
            return JSON.parse(stored);
        }
        // Primeira vez: salvar dados padrão
        this.save(NOTIFICATIONS_DB);
        return NOTIFICATIONS_DB;
    },

    save(notifications) {
        localStorage.setItem(this.storageKey, JSON.stringify(notifications));
    },

    getAll() {
        return this.load();
    },

    getByType(type) {
        return this.load().filter(n => n.type === type);
    },

    markAsRead(id) {
        const notifications = this.load();
        const notif = notifications.find(n => n.id === id);
        if (notif) {
            notif.read = true;
            this.save(notifications);
        }
    },

    markAllAsRead() {
        const notifications = this.load();
        notifications.forEach(n => n.read = true);
        this.save(notifications);
    },

    delete(id) {
        const notifications = this.load();
        const index = notifications.findIndex(n => n.id === id);
        if (index > -1) {
            notifications.splice(index, 1);
            this.save(notifications);
        }
    },

    deleteAll() {
        localStorage.setItem(this.storageKey, JSON.stringify([]));
    },

    getUnreadCount(type = null) {
        const notifications = this.load();
        if (type) {
            return notifications.filter(n => n.type === type && !n.read).length;
        }
        return notifications.filter(n => !n.read).length;
    }
};

// ── RENDERIZADOR DE UI ──
const UIRenderer = {
    renderNotifications(notifications, currentTab = 'todas') {
        const list = document.getElementById('notificationsList');
        const emptyState = document.getElementById('emptyState');

        if (notifications.length === 0) {
            list.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';

        list.innerHTML = notifications.map(notif => `
            <div class="notification-item ${notif.type} ${notif.unread ? 'unread' : ''}" data-id="${notif.id}">
                <div class="notification-icon">${notif.icon}</div>
                <div class="notification-content">
                    <div class="notification-header">
                        <h3 class="notification-title">${notif.title}</h3>
                        <span class="notification-time">${notif.time}</span>
                    </div>
                    <span class="notification-badge ${notif.type}">${this.getTypeLabel(notif.type)}</span>
                    <p class="notification-message">${notif.message}</p>
                    <div class="notification-actions">
                        <button class="btn-action btn-view" data-id="${notif.id}" data-action="view">${notif.action}</button>
                        <button class="btn-action btn-delete" data-id="${notif.id}" data-action="delete">🗑️ Deletar</button>
                    </div>
                </div>
                ${!notif.read ? '<div class="unread-indicator"></div>' : ''}
            </div>
        `).join('');

        this.updateCounts();
    },

    getTypeLabel(type) {
        const labels = {
            'pedidos': 'Pedido',
            'ofertas': 'Oferta',
            'seguranca': 'Segurança',
            'sistema': 'Sistema'
        };
        return labels[type] || type;
    },

    updateCounts() {
        const types = ['todas', 'pedidos', 'ofertas', 'seguranca', 'sistema'];
        types.forEach(type => {
            const countEl = document.getElementById(`count${this.capitalize(type)}`);
            if (countEl) {
                if (type === 'todas') {
                    countEl.innerText = NotificationsManager.getUnreadCount();
                } else {
                    countEl.innerText = NotificationsManager.getUnreadCount(type);
                }
            }
        });
    },

    capitalize(str) {
        return str.charAt(0).toUpperCase() + str.slice(1);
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
    let currentTab = 'todas';

    // Renderizar notificações iniciais
    const allNotifications = NotificationsManager.getAll();
    UIRenderer.renderNotifications(allNotifications, currentTab);

    // ── ABAS/CATEGORIAS ──
    const tabBtns = document.querySelectorAll('.tab-btn');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remover classe active de todos
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Atualizar tab atual
            currentTab = btn.dataset.tab;

            // Renderizar notificações da aba
            let notifications;
            if (currentTab === 'todas') {
                notifications = NotificationsManager.getAll();
            } else {
                notifications = NotificationsManager.getByType(currentTab);
            }

            UIRenderer.renderNotifications(notifications, currentTab);
            attachEventListeners();
        });
    });

    // ── MARCAR TODAS COMO LIDAS ──
    const markAllBtn = document.getElementById('markAllRead');
    if (markAllBtn) {
        markAllBtn.addEventListener('click', () => {
            NotificationsManager.markAllAsRead();
            const notifications = currentTab === 'todas' 
                ? NotificationsManager.getAll() 
                : NotificationsManager.getByType(currentTab);
            UIRenderer.renderNotifications(notifications, currentTab);
            attachEventListeners();
            showToast('✅ Todas as notificações marcadas como lidas!');
        });
    }

    // ── LIMPAR TUDO ──
    const clearAllBtn = document.getElementById('clearAll');
    if (clearAllBtn) {
        clearAllBtn.addEventListener('click', () => {
            if (confirm('Tem certeza que deseja deletar todas as notificações?')) {
                NotificationsManager.deleteAll();
                UIRenderer.renderNotifications([], currentTab);
                showToast('🗑️ Todas as notificações foram deletadas.');
            }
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
        document.querySelectorAll('.btn-action').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const action = btn.dataset.action;
                const id = parseInt(btn.dataset.id);

                if (action === 'view') {
                    NotificationsManager.markAsRead(id);
                    const notifications = currentTab === 'todas' 
                        ? NotificationsManager.getAll() 
                        : NotificationsManager.getByType(currentTab);
                    UIRenderer.renderNotifications(notifications, currentTab);
                    attachEventListeners();
                    showToast('👁️ Notificação marcada como lida.');
                } else if (action === 'delete') {
                    const card = btn.closest('.notification-item');
                    card.classList.add('removing');
                    setTimeout(() => {
                        NotificationsManager.delete(id);
                        const notifications = currentTab === 'todas' 
                            ? NotificationsManager.getAll() 
                            : NotificationsManager.getByType(currentTab);
                        UIRenderer.renderNotifications(notifications, currentTab);
                        attachEventListeners();
                        showToast('🗑️ Notificação deletada.');
                    }, 300);
                }
            });
        });
    }

    attachEventListeners();
});
