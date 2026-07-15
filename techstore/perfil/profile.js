/* =====================================================
   profile.js — TechBuild Store Logic (Dinâmico)
   ===================================================== */

// ── GERENCIADOR DE USUÁRIO ──
const UserManager = {
    // Dados padrão
    defaults: {
        name: 'Novo Usuário',
        email: 'usuario@techbuild.com',
        avatar: 'https://i.pravatar.cc/150?u=default',
        orders: 0,
        favorites: 0,
        coupons: 5
    },

    // Carregar dados do localStorage
    load() {
        const stored = localStorage.getItem('techbuild-user');
        if (stored) {
            return JSON.parse(stored);
        }
        return { ...this.defaults };
    },

    // Salvar dados no localStorage
    save(userData) {
        localStorage.setItem('techbuild-user', JSON.stringify(userData));
    },

    // Obter dados atuais
    get() {
        return this.load();
    },

    // Atualizar dados
    update(updates) {
        const current = this.load();
        const updated = { ...current, ...updates };
        this.save(updated);
        return updated;
    }
};

// ── RENDERIZADOR DE UI ──
const UIRenderer = {
    // Renderizar dados do usuário em toda a página
    renderUserData() {
        const user = UserManager.get();

        // Header Avatar
        const headerAvatar = document.getElementById('headerAvatar');
        if (headerAvatar) {
            headerAvatar.src = user.avatar;
            headerAvatar.alt = user.name;
        }

        // User Main Card
        const userNameMain = document.getElementById('userNameMain');
        const userEmailMain = document.getElementById('userEmailMain');
        const userAvatarMain = document.getElementById('userAvatarMain');
        const orderCount = document.getElementById('orderCount');
        const favCount = document.getElementById('favCount');

        if (userNameMain) userNameMain.innerText = user.name;
        if (userEmailMain) userEmailMain.innerText = user.email;
        if (userAvatarMain) {
            userAvatarMain.src = user.avatar;
            userAvatarMain.alt = user.name;
        }
        if (orderCount) orderCount.innerText = user.orders;
        if (favCount) favCount.innerText = user.favorites;

        // Settings Form
        const inputName = document.getElementById('inputName');
        const inputEmail = document.getElementById('inputEmail');
        if (inputName) inputName.value = user.name;
        if (inputEmail) inputEmail.value = user.email;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    
    // ── INICIALIZAR DADOS DO USUÁRIO ──
    UIRenderer.renderUserData();

    // ── TOAST (escopo global para ser acessível em qualquer lugar) ──
    const toast = document.getElementById('toast');
    window.showToast = function(message) {
        if (!toast) return;
        toast.innerText = message;
        toast.classList.add('show');
        clearTimeout(window._toastTimer);
        window._toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
    };

    // ── NAVEGAÇÃO SIDEBAR ──
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const contentSections = document.querySelectorAll('.content-section');

    sidebarLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href').substring(1);
            if (!targetId || targetId === '#') return;

            e.preventDefault();

            // Atualiza links ativos
            sidebarLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Atualiza seções ativas
            contentSections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });

            // Scroll para o topo no mobile
            if (window.innerWidth <= 768) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // ── TROCA DE TEMA ──
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;

    // Carregar tema salvo
    const savedTheme = localStorage.getItem('techbuild-theme') || 'light';
    body.className = savedTheme;

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            if (body.classList.contains('light')) {
                body.className = 'dark';
                localStorage.setItem('techbuild-theme', 'dark');
                showToast('🌙 Modo Escuro ativado!');
            } else {
                body.className = 'light';
                localStorage.setItem('techbuild-theme', 'light');
                showToast('☀️ Modo Claro ativado!');
            }
        });
    }

    // ── CONTADORES ANIMADOS ──
    const counters = document.querySelectorAll('.counter');
    const speed = 200;

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    // Iniciar contadores quando a seção estiver visível
    const observerOptions = { threshold: 0.5 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const statsGrid = document.querySelector('.stats-grid');
    if (statsGrid) observer.observe(statsGrid);

    // ── SALVAR CONFIGURAÇÕES DE PERFIL ──
    const btnSave = document.querySelector('.settings-card .btn-save');
    if (btnSave) {
        btnSave.addEventListener('click', () => {
            const inputName = document.getElementById('inputName');
            const inputEmail = document.getElementById('inputEmail');

            const name = inputName.value.trim();
            const email = inputEmail.value.trim();

            if (!name || !email) {
                showToast('⚠️ Preencha todos os campos!');
                return;
            }

            // Atualizar dados do usuário
            UserManager.update({
                name: name,
                email: email
            });

            // Renderizar novamente
            UIRenderer.renderUserData();

            // Feedback visual
            btnSave.innerText = 'Salvando...';
            setTimeout(() => {
                btnSave.innerText = 'Salvo!';
                showToast('✅ Perfil atualizado com sucesso!');
                setTimeout(() => {
                    btnSave.innerText = 'Salvar Alterações';
                }, 2000);
            }, 800);
        });
    }

    // ── EDITAR FOTO DE PERFIL ──
    const editAvatarBtn = document.getElementById('editAvatarBtn');
    if (editAvatarBtn) {
        editAvatarBtn.addEventListener('click', () => {
            const newUrl = prompt('Digite a URL da nova foto de perfil:', UserManager.get().avatar);
            if (newUrl && newUrl.trim()) {
                UserManager.update({ avatar: newUrl });
                UIRenderer.renderUserData();
                showToast('📷 Foto de perfil atualizada!');
            }
        });
    }

    // ── INTERAÇÕES DE BOTÕES ──
    // Copiar Cupom
    document.querySelectorAll('.btn-copy').forEach(btn => {
        btn.addEventListener('click', () => {
            const code = btn.parentElement.previousElementSibling.querySelector('h3').innerText;
            navigator.clipboard.writeText(code);
            showToast(`🎟️ Cupom ${code} copiado!`);
            btn.innerText = 'Copiado!';
            setTimeout(() => btn.innerText = 'Copiar', 2000);
        });
    });

    // Remover Favorito
    document.querySelectorAll('.btn-remove-fav').forEach(btn => {
        btn.addEventListener('click', () => {
            const card = btn.closest('.fav-card');
            card.style.opacity = '0';
            card.style.transform = 'scale(0.8)';
            setTimeout(() => {
                card.remove();
                showToast('🗑️ Produto removido dos favoritos.');
            }, 300);
        });
    });

    // Adicionar ao Carrinho
    document.querySelectorAll('.btn-add-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            showToast('🛒 Produto adicionado ao carrinho!');
        });
    });

    // Solicitar para ser Vendedor
    const btnSeller = document.querySelector('.btn-seller');
    if (btnSeller) {
        btnSeller.addEventListener('click', () => {
            showToast('🏪 Solicitação enviada! Aguarde nossa análise.');
        });
    }

    // Rastrear Pedido
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-track')) {
            showToast('📦 Abrindo rastreamento do pedido...');
        }
    });

    // ── FILTRO DE PEDIDOS ──
    document.querySelectorAll('.orders-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            document.querySelectorAll('.orders-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;
            document.querySelectorAll('#meus-pedidos tbody tr').forEach(row => {
                row.style.display = (filter === 'todos' || row.dataset.status === filter) ? '' : 'none';
            });
        });
    });

    // ── REMOVER ITEM DO CARRINHO ──
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('cart-remove')) {
            const row = e.target.closest('tr');
            if (row) {
                row.style.opacity = '0';
                row.style.transition = 'opacity .3s';
                setTimeout(() => { row.remove(); showToast('🗑️ Item removido do carrinho.'); }, 300);
            }
        }
    });

    // ── FINALIZAR COMPRA ──
    document.getElementById('btnFinalizarCompra')?.addEventListener('click', () => {
        showToast('🛒 Redirecionando para o checkout...');
    });

    // ── ADICIONAR CARTÃO ──
    document.getElementById('btnAddCard')?.addEventListener('click', () => {
        showToast('💳 Funcionalidade em breve!');
    });

    // ── ADICIONAR ENDEREÇO ──
    document.getElementById('btnAddAddress')?.addEventListener('click', () => {
        showToast('📍 Funcionalidade em breve!');
    });

    // ── NOTIFICAÇÕES — TOGGLE ──
    document.querySelectorAll('[data-notif]').forEach(toggle => {
        toggle.addEventListener('click', () => {
            toggle.classList.toggle('on');
            const label = toggle.classList.contains('on') ? 'ativada' : 'desativada';
            showToast(`🔔 Notificação ${label}!`);
        });
    });

    // ── TEMA — SEÇÃO APARÊNCIA ──
    const themeToggleAparencia = document.getElementById('themeToggleAparencia');
    if (themeToggleAparencia) {
        // Sincroniza estado inicial
        if (document.body.classList.contains('dark')) {
            themeToggleAparencia.querySelector('.toggle-circle').style.left = '27px';
        }
        themeToggleAparencia.addEventListener('click', () => {
            const isDark = document.body.classList.contains('dark');
            document.body.className = isDark ? 'light' : 'dark';
            localStorage.setItem('techbuild-theme', isDark ? 'light' : 'dark');
            showToast(isDark ? '☀️ Modo Claro ativado!' : '🌙 Modo Escuro ativado!');
        });
    }

    // ── IDIOMA ──
    document.getElementById('btnSaveLang')?.addEventListener('click', () => {
        const lang = document.getElementById('langSelect')?.value;
        localStorage.setItem('techbuild-lang', lang);
        showToast('🌍 Idioma salvo com sucesso!');
    });

    // ── VENDEDOR (seção dedicada) ──
    document.getElementById('btnSellerVendedor')?.addEventListener('click', () => {
        showToast('🏪 Solicitação enviada! Aguarde nossa análise.');
    });

    // ── MENU HAMBURGER (Mobile) ──
    const hamburger = document.getElementById('hamburger');
    const sidebar = document.getElementById('sidebar');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            const isOpen = hamburger.classList.toggle('open');
            hamburger.setAttribute('aria-expanded', String(isOpen));
            if (sidebar) {
                sidebar.style.display = isOpen ? 'block' : '';
            }
        });
    }

    // ── LOGOUT ──
    const logoutLink = document.querySelector('.logout');
    if (logoutLink) {
        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm('Tem certeza que deseja sair?')) {
                showToast('👋 Até logo!');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 1500);
            }
        });
    }
});