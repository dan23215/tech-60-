/* =====================================================
   support.js — TechBuild AI Support Logic
===================================================== */

/* ══════════════════════════════════
   BANCO DE RESPOSTAS DA IA
══════════════════════════════════ */
const AI_KNOWLEDGE = {
  // Saudações
  greetings: {
    patterns: ['oi', 'olá', 'ola', 'hey', 'hello', 'bom dia', 'boa tarde', 'boa noite', 'tudo bem', 'e aí'],
    response: () => `Olá! 👋 Sou o **TechBuild AI**, seu assistente de tecnologia premium!\n\nPosso te ajudar com:\n\n• 🛒 Recomendações de produtos\n• 📦 Status de pedidos\n• 💳 Dúvidas sobre pagamento\n• 🔧 Suporte técnico\n• 🎮 Builds gamer personalizados\n\nO que você precisa hoje?`
  },

  // PC Gamer / Build
  pc: {
    patterns: ['montar pc', 'pc gamer', 'build', 'computador gamer', 'quero um pc', 'configurar pc', 'peças', 'processador', 'placa de vídeo', 'gpu', 'cpu', 'pc novo'],
    response: (msg) => {
      const budget = extractBudget(msg);
      if (budget && budget <= 3000) {
        return buildResponse('entrada', budget);
      } else if (budget && budget <= 6000) {
        return buildResponse('intermediario', budget);
      } else if (budget && budget > 6000) {
        return buildResponse('top', budget);
      }
      return `Ótima escolha! 🖥️ Para montar o PC perfeito para você, me conta:\n\n**Qual é seu orçamento aproximado?**\n\n• 💚 Até R$ 3.000 — Build de entrada\n• 💛 R$ 3.000 a R$ 6.000 — Build intermediário\n• 🔴 Acima de R$ 6.000 — Build top de linha\n\n**Para que vai usar?** (jogos, edição, streaming, trabalho)\n\nCom essas informações monto o build ideal pra você! 🚀`;
    }
  },

  // Promoções
  promo: {
    patterns: ['promoção', 'promocao', 'desconto', 'oferta', 'barato', 'mais barato', 'promoções', 'sale', 'cupom', 'coupon', 'melhores promoções', 'ofertas'],
    response: () => `🔥 **Promoções em destaque hoje!**\n\nConfira as melhores ofertas da TechBuild Store:\n\n${buildProductCard('RTX 4070', 'Placa de Vídeo NVIDIA GeForce', 'R$ 2.699,00', 'era R$ 3.499', '🖥️')}\n${buildProductCard('iPhone 15', 'Apple iPhone 15 128GB', 'R$ 4.299,00', 'era R$ 5.499', '📱')}\n${buildProductCard('AirPods Pro 2', 'Apple AirPods Pro 2ª Geração', 'R$ 1.299,00', 'era R$ 1.899', '🎧')}\n\n⚡ **Ofertas Relâmpago** terminam em **2h 47min**!\n\n💡 Use o cupom **TECH10** para 10% OFF em qualquer produto!`
  },

  // Pagamento
  pagamento: {
    patterns: ['pagamento', 'pagar', 'cartão', 'pix', 'boleto', 'parcelar', 'parcela', 'crédito', 'débito', 'não consigo pagar', 'erro no pagamento', 'ajuda com pagamento'],
    response: () => `💳 **Formas de pagamento aceitas:**\n\n• **PIX** — 5% de desconto, compensação imediata ⚡\n• **Cartão de crédito** — até 12x (juros a partir da 4ª parcela)\n• **Cartão de débito** — à vista\n• **Boleto bancário** — prazo de até 3 dias úteis\n• **PayPal / PicPay** — conforme política do emissor\n\n---\n\n🔒 Todas as transações são **100% seguras** com criptografia SSL e certificação PCI-DSS.\n\nTeve algum **problema específico no pagamento**? Me descreve que te ajudo a resolver! 🙏`
  },

  // Pedido / Rastreamento
  pedido: {
    patterns: ['pedido', 'rastrear', 'entrega', 'onde está', 'meu pedido', 'status', 'prazo', 'chegou', 'não chegou', 'acompanhar', 'rastrear pedido', 'código de rastreio'],
    response: () => `📦 **Rastreamento de Pedido**\n\nPara consultar seu pedido, preciso de uma dessas informações:\n\n• Número do pedido (ex: **TB-2026-00123**)\n• E-mail cadastrado na compra\n\n**Status possíveis:**\n\n• ⏳ **Aguardando pagamento** — confirme o pagamento\n• ✅ **Aprovado** — pedido em separação\n• 📦 **Em transporte** — a caminho!\n• 🏠 **Entregue** — chegou!\n\n💡 Você também pode acompanhar em **Minha Conta → Meus Pedidos**.\n\nMe passa o número do pedido que verifico o status pra você! 🔍`
  },

  // Smartphones
  smartphones: {
    patterns: ['smartphone', 'celular', 'iphone', 'samsung', 'android', 'ios', 'quero um celular', 'novo celular', 'smartphones', 'ver smartphones', 'qual celular'],
    response: () => `📱 **Smartphones em destaque:**\n\n${buildProductCard('iPhone 16 Pro Max', 'Apple A18 Pro • 256GB • Titânio', 'R$ 9.249,00', 'era R$ 11.499', '📱')}\n${buildProductCard('Samsung Galaxy S24 Ultra', 'Snapdragon 8 Gen 3 • 256GB', 'R$ 7.499,00', 'era R$ 9.299', '📱')}\n${buildProductCard('Google Pixel 9 Pro', 'Google Tensor G4 • 128GB', 'R$ 5.299,00', 'era R$ 6.499', '📱')}\n\n**Preciso de ajuda para escolher?** Me conta:\n• 💰 Orçamento\n• 🎯 Uso principal (câmera, performance, bateria)\n• 🔵 Preferência de SO (iOS ou Android)\n\nRecomendo o ideal pra você! 😊`
  },

  // Games
  games: {
    patterns: ['game', 'games', 'jogo', 'jogar', 'playstation', 'ps5', 'xbox', 'nintendo', 'switch', 'console', 'gamer', 'headset', 'controle', 'produtos gamers'],
    response: () => `🎮 **Mundo Gamer TechBuild!**\n\n**Consoles:**\n${buildProductCard('PlayStation 5 Pro', 'Sony PS5 Pro + 2 Controles DualSense', 'R$ 4.999,00', 'era R$ 5.999', '🎮')}\n${buildProductCard('Xbox Series X', 'Microsoft 1TB SSD + 3 meses Game Pass', 'R$ 3.299,00', 'era R$ 3.999', '🎮')}\n\n**Periféricos Gamer:**\n\n• 🎧 Headset HyperX Cloud III — **R$ 699,00**\n• 🖱️ Mouse Logitech G Pro X — **R$ 549,00**\n• ⌨️ Teclado Razer BlackWidow — **R$ 799,00**\n• 💺 Cadeira Gamer DXRacer — **R$ 1.299,00**\n\n**Quer montar um setup gamer completo?** Me conta seu orçamento! 🚀`
  },

  // Drones
  drones: {
    patterns: ['drone', 'dji', 'voar', 'câmera aérea', 'fpv'],
    response: () => `🚁 **Drones em destaque:**\n\n${buildProductCard('DJI Mini 4 Pro', '4K/60fps • 34min voo • Evit. obstáculos', 'R$ 5.299,00', 'era R$ 6.499', '🚁')}\n${buildProductCard('DJI Air 3', '4K HDR • 46min voo • Dual câmera', 'R$ 7.499,00', 'era R$ 8.999', '🚁')}\n${buildProductCard('DJI Avata 2', 'FPV Imersivo • 4K • Ultra estável', 'R$ 4.299,00', 'era R$ 5.199', '🚁')}\n\n💡 **Iniciante?** O **DJI Mini 4 Pro** é a melhor escolha — leve, inteligente e acessível!`
  },

  // Áudio
  audio: {
    patterns: ['fone', 'headphone', 'headset', 'airpods', 'sony', 'bose', 'jbl', 'caixa de som', 'áudio', 'som', 'cancelamento de ruído'],
    response: () => `🎧 **Os melhores em Áudio:**\n\n${buildProductCard('Sony WH-1000XM6', 'ANC premium • 30h bateria • LDAC', 'R$ 2.299,00', 'era R$ 2.999', '🎧')}\n${buildProductCard('AirPods Pro 2', 'ANC adaptativo • Audio espacial • USB-C', 'R$ 1.499,00', 'era R$ 1.899', '🎧')}\n${buildProductCard('Bose QuietComfort 45', 'ANC premiado • 24h • Super conforto', 'R$ 1.899,00', 'era R$ 2.499', '🎧')}\n\n**Uso principal?**\n• 🎵 Música casual → AirPods Pro 2\n• 🏢 Trabalho/viagem → Sony XM6 ou Bose QC45\n• 🎮 Gaming → HyperX Cloud III`
  },

  // Atendente humano
  atendente: {
    patterns: ['atendente', 'humano', 'pessoa', 'falar com alguém', 'suporte humano', 'falar com atendente'],
    response: () => `🧑‍💼 **Transferindo para atendimento humano...**\n\nNossos canais de atendimento:\n\n• 💬 **Chat ao vivo** — Seg a Sex, 8h às 20h · Sab, 9h às 15h\n• 📞 **Telefone** — (45) 3333-0000\n• 📧 **E-mail** — suporte@techbuildstore.com.br\n• 🎟️ **Ticket** — Resposta em até 24h úteis\n\n⏰ **Tempo médio de espera:** 3 minutos\n\nEnquanto aguarda, posso tentar resolver sua dúvida! O que aconteceu? 😊`
  },

  // Oferta relâmpago
  relampago: {
    patterns: ['relâmpago', 'relampago', 'flash', 'ofertas relâmpago', 'oferta relampago'],
    response: () => `⚡ **OFERTAS RELÂMPAGO — Acabando logo!**\n\n⏱️ Termina em: **2h 12min**\n\n${buildProductCard('RTX 4090', 'NVIDIA GeForce RTX 4090 24GB', 'R$ 9.749,00', 'era R$ 12.999', '🖥️')}\n${buildProductCard('MacBook Pro M4', 'Apple M4 Pro • 14" • 512GB', 'R$ 12.499,00', 'era R$ 15.999', '💻')}\n${buildProductCard('DJI Mini 4 Pro', 'Drone 4K • Fly More Combo', 'R$ 4.799,00', 'era R$ 5.999', '🚁')}\n\n🔥 **Só enquanto durar o estoque!** Adicione ao carrinho agora!`
  },

  // Agradecimento
  thanks: {
    patterns: ['obrigado', 'obrigada', 'valeu', 'vlw', 'thanks', 'grato', 'muito obrigado'],
    response: () => `De nada! 😊 Fico feliz em ter ajudado!\n\nSe precisar de mais alguma coisa — produtos, pedidos, suporte técnico — é só chamar. Estou sempre aqui! 🚀\n\n*TechBuild AI — sempre pronto pra você.*`
  },

  // Técnico
  tecnico: {
    patterns: ['não funciona', 'defeito', 'problema', 'quebrou', 'travando', 'lento', 'tela', 'bateria', 'carregando', 'suporte técnico'],
    response: () => `🔧 **Suporte Técnico TechBuild**\n\nMe conta mais sobre o problema:\n\n**1. Qual produto está com defeito?**\n**2. Quando começou o problema?**\n**3. Você tem a nota fiscal?**\n\n**Soluções rápidas:**\n\n• 🔄 **Reiniciar** — resolve 70% dos problemas\n• 🔋 **Bateria** — carregue por 2h sem usar\n• 💾 **Software** — atualize para a última versão\n• 🌡️ **Superaquecimento** — limpe as ventoinhas\n\nSe o produto tem **menos de 90 dias**, pode ser garantia legal! Abra um chamado pelo e-mail **garantia@techbuildstore.com.br** 🛡️`
  },

  // Padrão (fallback)
  default: {
    response: (msg) => {
      const responses = [
        `Entendi sua pergunta sobre "${msg.slice(0,40)}..."! 🤔\n\nSou especialista em tecnologia e posso ajudar com:\n\n• 🛒 **Compras e produtos**\n• 📦 **Pedidos e entregas**\n• 💳 **Pagamentos**\n• 🔧 **Suporte técnico**\n• 🎮 **Recomendações gamer**\n\nPoderia me dar mais detalhes? Quanto mais você conta, melhor posso te ajudar! 😊`,
        `Boa pergunta! 💡 Para te dar a melhor resposta sobre isso, me conta um pouco mais?\n\nOu se preferir, pode escolher uma das opções abaixo para eu direcionar melhor o atendimento:`,
        `Vou pesquisar isso para você! 🔍\n\nEnquanto isso, veja se uma dessas opções resolve:\n\n• Dúvida sobre **produto** → descreva o que precisa\n• **Problema técnico** → qual dispositivo e o erro\n• **Pedido** → informe o número do pedido\n• **Pagamento** → descreva o problema\n\nEstou aqui para ajudar! 🚀`
      ];
      return responses[Math.floor(Math.random() * responses.length)];
    }
  }
};

/* ── HELPERS ── */
function extractBudget(msg) {
  const match = msg.match(/r?\$?\s*(\d[\d.,]*)/i);
  if (match) {
    return parseFloat(match[1].replace(/\./g, '').replace(',', '.'));
  }
  return null;
}

function buildResponse(tier, budget) {
  const builds = {
    entrada: {
      title: '🟢 Build Entrada — Até R$ 3.000',
      parts: [
        { name: 'Ryzen 5 5600', type: 'Processador', price: 'R$ 579,00', emoji: '⚡' },
        { name: 'RX 6600 XT', type: 'Placa de Vídeo', price: 'R$ 1.099,00', emoji: '🎮' },
        { name: 'Kingston 16GB DDR4', type: 'Memória RAM', price: 'R$ 219,00', emoji: '💾' },
        { name: 'SSD Kingston 480GB', type: 'Armazenamento', price: 'R$ 189,00', emoji: '💿' },
      ],
      total: 'R$ 2.086,00',
      perf: 'FHD em High em todos os jogos modernos'
    },
    intermediario: {
      title: '🟡 Build Intermediário — Até R$ 6.000',
      parts: [
        { name: 'Ryzen 7 7700X', type: 'Processador', price: 'R$ 1.349,00', emoji: '⚡' },
        { name: 'RTX 4070', type: 'Placa de Vídeo', price: 'R$ 2.699,00', emoji: '🎮' },
        { name: 'Corsair 32GB DDR5', type: 'Memória RAM', price: 'R$ 499,00', emoji: '💾' },
        { name: 'Samsung 1TB NVMe', type: 'Armazenamento', price: 'R$ 389,00', emoji: '💿' },
      ],
      total: 'R$ 4.936,00',
      perf: '1440p em Ultra em todos os jogos'
    },
    top: {
      title: '🔴 Build Top de Linha — Premium',
      parts: [
        { name: 'Core i9-14900K', type: 'Processador', price: 'R$ 2.999,00', emoji: '⚡' },
        { name: 'RTX 4090', type: 'Placa de Vídeo', price: 'R$ 9.749,00', emoji: '🎮' },
        { name: 'Corsair 64GB DDR5', type: 'Memória RAM', price: 'R$ 899,00', emoji: '💾' },
        { name: 'Samsung 2TB NVMe', type: 'Armazenamento', price: 'R$ 699,00', emoji: '💿' },
      ],
      total: 'R$ 14.346,00',
      perf: '4K/144fps em todos os jogos com Ray Tracing'
    }
  };

  const b = builds[tier];
  let html = `${b.title}\n\n`;
  b.parts.forEach(p => {
    html += `**${p.emoji} ${p.name}** — *${p.type}* · ${p.price}\n`;
  });
  html += `\n💰 **Total estimado:** ${b.total}\n🎯 **Performance:** ${b.perf}\n\n💡 Adicione uma placa-mãe, fonte e gabinete para completar o build! Quer que eu sugira?`;
  return html;
}

function buildProductCard(name, desc, price, old, emoji) {
  return `\n**${emoji} ${name}** — ${desc}\n💰 ~~${old}~~ → **${price}**\n`;
}

/* ══════════════════════════════════
   ENCONTRAR RESPOSTA
══════════════════════════════════ */
function findResponse(msg) {
  const lc = msg.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

  for (const [key, data] of Object.entries(AI_KNOWLEDGE)) {
    if (key === 'default') continue;
    if (data.patterns && data.patterns.some(p =>
      lc.includes(p.normalize('NFD').replace(/[\u0300-\u036f]/g, ''))
    )) {
      return typeof data.response === 'function' ? data.response(msg) : data.response;
    }
  }

  return AI_KNOWLEDGE.default.response(msg);
}

/* ══════════════════════════════════
   RENDERIZAR MARKDOWN SIMPLES
══════════════════════════════════ */
function renderMarkdown(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/~~(.*?)~~/g, '<del>$1</del>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`(.*?)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br>');
}

/* ══════════════════════════════════
   HORA ATUAL
══════════════════════════════════ */
function nowTime() {
  return new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

/* ══════════════════════════════════
   ESTADO DA APLICAÇÃO
══════════════════════════════════ */
const state = {
  messages: [],
  isTyping: false,
  msgId: 0
};

/* ══════════════════════════════════
   DOM REFS
══════════════════════════════════ */
const chatBody         = document.getElementById('chatBody');
const messagesContainer= document.getElementById('messagesContainer');
const welcomeScreen    = document.getElementById('welcomeScreen');
const msgInput         = document.getElementById('msgInput');
const sendBtn          = document.getElementById('sendBtn');
const quickReplies     = document.getElementById('quickReplies');
const toastWrap        = document.getElementById('toastWrap');
const sidebar          = document.getElementById('sidebar');
const sidebarOverlay   = document.getElementById('sidebarOverlay');
const hamburger        = document.getElementById('hamburger');
const sidebarClose     = document.getElementById('sidebarClose');
const themeBtn         = document.getElementById('themeBtn');
const clearChatBtn     = document.getElementById('clearChatBtn');
const btnNewChat       = document.getElementById('btnNewChat');
const aiStatusText     = document.getElementById('aiStatusText');

/* ══════════════════════════════════
   TEMA
══════════════════════════════════ */
(function initTheme() {
  const KEY = 'tb_theme';
  const saved = localStorage.getItem(KEY);
  const dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(dark);
})();

function applyTheme(dark) {
  document.body.classList.toggle('dark', dark);
  document.body.classList.toggle('light', !dark);
  if (themeBtn) themeBtn.textContent = dark ? '☀️' : '🌙';
  localStorage.setItem('tb_theme', dark ? 'dark' : 'light');
}

themeBtn?.addEventListener('click', () => {
  applyTheme(!document.body.classList.contains('dark'));
});

/* ══════════════════════════════════
   SIDEBAR
══════════════════════════════════ */
function openSidebar() {
  sidebar.classList.add('open');
  sidebarOverlay.classList.add('show');
  hamburger.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
}
function closeSidebar() {
  sidebar.classList.remove('open');
  sidebarOverlay.classList.remove('show');
  hamburger.classList.remove('open');
  hamburger.setAttribute('aria-expanded', 'false');
}

hamburger?.addEventListener('click', () => {
  sidebar.classList.contains('open') ? closeSidebar() : openSidebar();
});
sidebarClose?.addEventListener('click', closeSidebar);
sidebarOverlay?.addEventListener('click', closeSidebar);

// Nav items
document.querySelectorAll('.nav-item[data-topic]').forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    item.classList.add('active');
    const topic = item.dataset.topic;
    closeSidebar();
    // Envia mensagem contextual
    const topicMsgs = {
      geral:       'Olá! Preciso de suporte geral.',
      compras:     'Quero ajuda para realizar uma compra.',
      pedidos:     'Quero rastrear meu pedido.',
      pagamentos:  'Preciso de ajuda com pagamento.',
      entregas:    'Quero informações sobre entrega.',
      tecnico:     'Preciso de suporte técnico.',
      games:       'Quero ver produtos gamers.',
      pcs:         'Quero montar um PC gamer.',
      smartphones: 'Quais smartphones vocês têm?',
      drones:      'Quero ver os drones disponíveis.',
      audio:       'Quero ver produtos de áudio.',
      config:      'Quero acessar as configurações.',
    };
    if (topicMsgs[topic]) {
      setTimeout(() => sendMessage(topicMsgs[topic]), 250);
    }
  });
});

/* ══════════════════════════════════
   TOAST
══════════════════════════════════ */
function showToast(msg, emoji = 'ℹ️', duration = 3000) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span>${emoji}</span> ${msg}`;
  toastWrap.appendChild(el);
  setTimeout(() => {
    el.classList.add('removing');
    setTimeout(() => el.remove(), 350);
  }, duration);
}

/* ══════════════════════════════════
   SCROLL
══════════════════════════════════ */
function scrollToBottom(smooth = true) {
  setTimeout(() => {
    chatBody.scrollTo({ top: chatBody.scrollHeight, behavior: smooth ? 'smooth' : 'auto' });
  }, 50);
}

/* ══════════════════════════════════
   ADICIONAR MENSAGEM
══════════════════════════════════ */
function addMessage(text, role = 'user') {
  // Esconde welcome na primeira mensagem
  if (welcomeScreen && welcomeScreen.style.display !== 'none') {
    welcomeScreen.style.transition = 'opacity .3s';
    welcomeScreen.style.opacity = '0';
    setTimeout(() => { welcomeScreen.style.display = 'none'; }, 300);
  }

  state.msgId++;
  const id = `msg-${state.msgId}`;

  const group = document.createElement('div');
  group.className = `msg-group ${role}`;
  group.id = id;

  const avatar = document.createElement('div');
  avatar.className = 'msg-avatar';
  avatar.textContent = role === 'ai' ? '⚡' : '👤';

  const content = document.createElement('div');
  content.className = 'msg-content';

  const bubble = document.createElement('div');
  bubble.className = 'msg-bubble';
  bubble.innerHTML = renderMarkdown(text);

  const time = document.createElement('div');
  time.className = 'msg-time';
  time.textContent = nowTime();

  content.appendChild(bubble);
  content.appendChild(time);
  group.appendChild(avatar);
  group.appendChild(content);
  messagesContainer.appendChild(group);

  state.messages.push({ id, role, text, time: nowTime() });
  scrollToBottom();
  return id;
}

/* ══════════════════════════════════
   INDICADOR DE DIGITANDO
══════════════════════════════════ */
function showTyping() {
  if (state.isTyping) return;
  state.isTyping = true;

  aiStatusText.textContent = 'Digitando…';

  const el = document.createElement('div');
  el.className = 'typing-indicator';
  el.id = 'typingIndicator';
  el.innerHTML = `
    <div class="typing-avatar">⚡</div>
    <div class="typing-bubble">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>
  `;
  messagesContainer.appendChild(el);
  scrollToBottom();
}

function hideTyping() {
  state.isTyping = false;
  aiStatusText.textContent = 'Online • Respondendo em segundos';
  const el = document.getElementById('typingIndicator');
  if (el) el.remove();
}

/* ══════════════════════════════════
   ENVIAR MENSAGEM
══════════════════════════════════ */
async function sendMessage(text) {
  const msg = (text || msgInput.value).trim();
  if (!msg || state.isTyping) return;

  // Limpa input
  if (!text) {
    msgInput.value = '';
    msgInput.style.height = 'auto';
  }
  sendBtn.disabled = true;

  // Mensagem do usuário
  addMessage(msg, 'user');

  // Tipando
  const delay = 800 + Math.random() * 1200;
  setTimeout(() => showTyping(), 300);

  // Resposta da IA
  setTimeout(() => {
    hideTyping();
    const response = findResponse(msg);
    addMessage(response, 'ai');
    sendBtn.disabled = !msgInput.value.trim();

    // Toast ocasional
    if (Math.random() < 0.25) {
      const tips = [
        ['Use o cupom TECH10 para 10% OFF!', '🎟️'],
        ['Parcele em até 12x sem juros no cartão!', '💳'],
        ['Frete grátis acima de R$ 299!', '🚚'],
        ['Programa de pontos: ganhe a cada compra!', '⭐'],
      ];
      const [tipMsg, tipEmoji] = tips[Math.floor(Math.random() * tips.length)];
      showToast(tipMsg, tipEmoji, 4000);
    }
  }, delay);
}

/* ══════════════════════════════════
   INPUT HANDLERS
══════════════════════════════════ */
msgInput?.addEventListener('input', () => {
  sendBtn.disabled = !msgInput.value.trim();
  // Auto-resize
  msgInput.style.height = 'auto';
  msgInput.style.height = Math.min(msgInput.scrollHeight, 120) + 'px';
});

msgInput?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    if (!sendBtn.disabled) sendMessage();
  }
});

sendBtn?.addEventListener('click', () => sendMessage());

/* ══════════════════════════════════
   QUICK REPLIES
══════════════════════════════════ */
document.querySelectorAll('.qr-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    sendMessage(btn.dataset.msg);
  });
});

/* ══════════════════════════════════
   BOTÕES EXTRAS
══════════════════════════════════ */
document.getElementById('attachBtn')?.addEventListener('click', () => {
  showToast('Anexo de arquivos em breve!', '📎');
});
document.getElementById('emojiBtn')?.addEventListener('click', () => {
  showToast('Seletor de emojis em breve!', '😊');
});
document.getElementById('micBtn')?.addEventListener('click', () => {
  showToast('Reconhecimento de voz em breve!', '🎤');
});

/* ══════════════════════════════════
   NOVO CHAT
══════════════════════════════════ */
function resetChat() {
  messagesContainer.innerHTML = '';
  state.messages = [];
  state.msgId = 0;
  welcomeScreen.style.display = '';
  welcomeScreen.style.opacity = '1';
  msgInput.value = '';
  sendBtn.disabled = true;
  showToast('Nova conversa iniciada!', '✨');
}

btnNewChat?.addEventListener('click', resetChat);
clearChatBtn?.addEventListener('click', () => {
  if (state.messages.length === 0) { showToast('Nenhuma mensagem para limpar.', 'ℹ️'); return; }
  if (confirm('Limpar toda a conversa?')) resetChat();
});

/* ══════════════════════════════════
   MENSAGEM DE BOAS-VINDAS AUTOMÁTICA
══════════════════════════════════ */
(function initWelcomeMsg() {
  setTimeout(() => {
    // Não mostra mensagem automática, mantém welcome screen
    showToast('TechBuild AI está online e pronto para ajudar! ⚡', '🤖', 4000);
  }, 1200);
})();
