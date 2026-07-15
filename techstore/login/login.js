/* =====================================================
   login.js — Lógica da página de Login / Registro
   TechBuild Store
===================================================== */

/* ── TEMA ── */
(function () {
  const btn  = document.getElementById('themeBtn');
  const body = document.body;
  const KEY  = 'tb_theme';

  function applyTheme(dark) {
    body.classList.toggle('dark',  dark);
    body.classList.toggle('light', !dark);
    if (btn) btn.textContent = dark ? '☀️' : '🌙';
    localStorage.setItem(KEY, dark ? 'dark' : 'light');
  }

  const saved = localStorage.getItem(KEY);
  if (saved) {
    applyTheme(saved === 'dark');
  } else {
    applyTheme(window.matchMedia('(prefers-color-scheme: dark)').matches);
  }

  btn?.addEventListener('click', () => applyTheme(!body.classList.contains('dark')));
})();

/* ── TOAST ── */
let _toastTimer;
function showToast(msg, dur = 2800) {
  const el = document.getElementById('toast');
  if (!el) return;
  clearTimeout(_toastTimer);
  el.textContent = msg;
  el.classList.add('show');
  _toastTimer = setTimeout(() => el.classList.remove('show'), dur);
}

/* ── ABAS (Entrar / Criar conta) ── */
(function () {
  const tL  = document.getElementById('tabLogin');
  const tR  = document.getElementById('tabRegister');
  const pL  = document.getElementById('panelLogin');
  const pR  = document.getElementById('panelRegister');
  const ind = document.getElementById('tabIndicator');

  function showLogin() {
    tL.classList.add('active');     tL.setAttribute('aria-selected', 'true');
    tR.classList.remove('active');  tR.setAttribute('aria-selected', 'false');
    pL.style.display = '';
    pR.style.display = 'none';
    ind.classList.remove('right');
  }

  function showRegister() {
    tR.classList.add('active');     tR.setAttribute('aria-selected', 'true');
    tL.classList.remove('active');  tL.setAttribute('aria-selected', 'false');
    pR.style.display = '';
    pL.style.display = 'none';
    ind.classList.add('right');
  }

  tL?.addEventListener('click', showLogin);
  tR?.addEventListener('click', showRegister);
  document.getElementById('toRegister')?.addEventListener('click', showRegister);
  document.getElementById('toLogin')?.addEventListener('click', showLogin);
})();

/* ── MOSTRAR / OCULTAR SENHA ── */
function bindToggle(btnId, inputId) {
  const btn   = document.getElementById(btnId);
  const input = document.getElementById(inputId);
  if (!btn || !input) return;
  btn.addEventListener('click', () => {
    const isPass    = input.type === 'password';
    input.type      = isPass ? 'text' : 'password';
    btn.textContent = isPass ? '🙈' : '👁️';
  });
}
bindToggle('tgLoginPass',    'loginPass');
bindToggle('tgRegPass',      'regPass');
bindToggle('tgRegPassConf',  'regPassConf');

/* ── MEDIDOR DE FORÇA DA SENHA ── */
(function () {
  const input = document.getElementById('regPass');
  const fill  = document.getElementById('strengthFill');
  const label = document.getElementById('strengthLabel');
  if (!input) return;

  const levels = [
    { c: '#ef4444', t: 'Muito fraca',  w: '15%'  },
    { c: '#f97316', t: 'Fraca',        w: '35%'  },
    { c: '#eab308', t: 'Média',        w: '60%'  },
    { c: '#22c55e', t: 'Forte',        w: '80%'  },
    { c: '#16a34a', t: 'Muito forte',  w: '100%' },
  ];

  function calcStrength(p) {
    let s = 0;
    if (p.length >= 8)            s++;
    if (p.length >= 12)           s++;
    if (/[A-Z]/.test(p))          s++;
    if (/[0-9]/.test(p))          s++;
    if (/[^A-Za-z0-9]/.test(p))   s++;
    return Math.min(s, 4);
  }

  input.addEventListener('input', () => {
    const p = input.value;
    if (!p) {
      fill.style.width    = '0';
      label.textContent   = 'Digite uma senha';
      label.style.color   = '';
      return;
    }
    const s = calcStrength(p);
    fill.style.width      = levels[s].w;
    fill.style.background = levels[s].c;
    label.textContent     = levels[s].t;
    label.style.color     = levels[s].c;
  });
})();

/* ── VALIDAÇÃO — FORMULÁRIO LOGIN ── */
(function () {
  const form   = document.getElementById('loginForm');
  if (!form) return;
  const email  = document.getElementById('loginEmail');
  const pass   = document.getElementById('loginPass');
  const btn    = document.getElementById('btnLogin');
  const txt    = document.getElementById('btnLoginTxt');
  const loader = document.getElementById('loginLoader');

  function setError(input, errId, msg) {
    input.classList.add('is-error');
    input.classList.remove('is-ok');
    document.getElementById(errId).textContent = '⚠ ' + msg;
  }
  function setOk(input, errId) {
    input.classList.remove('is-error');
    input.classList.add('is-ok');
    document.getElementById(errId).textContent = '';
  }

  function validateEmail() {
    const v = email.value.trim();
    if (!v) { setError(email, 'loginEmailErr', 'O e-mail é obrigatório.'); return false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) { setError(email, 'loginEmailErr', 'Formato inválido.'); return false; }
    setOk(email, 'loginEmailErr');
    return true;
  }
  function validatePass() {
    if (!pass.value) { setError(pass, 'loginPassErr', 'A senha é obrigatória.'); return false; }
    if (pass.value.length < 6) { setError(pass, 'loginPassErr', 'Mínimo 6 caracteres.'); return false; }
    setOk(pass, 'loginPassErr');
    return true;
  }

  email.addEventListener('blur', validateEmail);
  pass.addEventListener('blur',  validatePass);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!(validateEmail() & validatePass())) return;

    btn.disabled        = true;
    txt.style.display   = 'none';
    loader.style.display = 'inline-block';

    /* Em produção: substituir por fetch('/api/login', { method:'POST', body: formData }) */
    setTimeout(() => {
      btn.disabled        = false;
      txt.style.display   = 'inline';
      loader.style.display = 'none';
      showToast('✅ Login realizado com sucesso!');
      setTimeout(() => { window.location.href = '../perfil/profile.html'; }, 900);
    }, 1800);
  });
})();

/* ── VALIDAÇÃO — FORMULÁRIO REGISTRO ── */
(function () {
  const form    = document.getElementById('registerForm');
  if (!form) return;
  const name    = document.getElementById('regName');
  const email   = document.getElementById('regEmail');
  const pass    = document.getElementById('regPass');
  const conf    = document.getElementById('regPassConf');
  const terms   = document.getElementById('regTerms');
  const btn     = document.getElementById('btnRegister');
  const txt     = document.getElementById('btnRegisterTxt');
  const loader  = document.getElementById('registerLoader');
  const success = document.getElementById('successScreen');

  function setError(input, errId, msg) {
    if (input) { input.classList.add('is-error'); input.classList.remove('is-ok'); }
    document.getElementById(errId).textContent = '⚠ ' + msg;
  }
  function setOk(input, errId) {
    if (input) { input.classList.remove('is-error'); input.classList.add('is-ok'); }
    document.getElementById(errId).textContent = '';
  }

  function vName()  {
    if (!name.value.trim() || name.value.trim().length < 3) {
      setError(name, 'regNameErr', 'Nome obrigatório (mín. 3 letras).');
      return false;
    }
    setOk(name, 'regNameErr'); return true;
  }
  function vEmail() {
    const v = email.value.trim();
    if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) {
      setError(email, 'regEmailErr', 'E-mail inválido.'); return false;
    }
    setOk(email, 'regEmailErr'); return true;
  }
  function vPass()  {
    if (pass.value.length < 8) {
      setError(pass, 'regPassErr', 'Mínimo 8 caracteres.'); return false;
    }
    setOk(pass, 'regPassErr'); return true;
  }
  function vConf()  {
    if (conf.value !== pass.value) {
      setError(conf, 'regPassConfErr', 'As senhas não conferem.'); return false;
    }
    setOk(conf, 'regPassConfErr'); return true;
  }
  function vTerms() {
    if (!terms.checked) {
      document.getElementById('regTermsErr').textContent = '⚠ Aceite os termos para continuar.';
      return false;
    }
    document.getElementById('regTermsErr').textContent = '';
    return true;
  }

  name.addEventListener('blur',    vName);
  email.addEventListener('blur',   vEmail);
  pass.addEventListener('blur',    vPass);
  conf.addEventListener('blur',    vConf);
  terms.addEventListener('change', vTerms);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!(vName() & vEmail() & vPass() & vConf() & vTerms())) return;

    btn.disabled        = true;
    txt.style.display   = 'none';
    loader.style.display = 'inline-block';

    /* Em produção: substituir por fetch('/api/register', { method:'POST', body: formData }) */
    setTimeout(() => {
      document.querySelector('.auth-tabs').style.display = 'none';
      document.getElementById('panelRegister').style.display = 'none';
      success.style.display = '';
      setTimeout(() => { window.location.href = 'perfil.html'; }, 2200);
    }, 1800);
  });
})();

/* ── BOTÕES SOCIAIS (placeholders) ── */
document.getElementById('btnGoogle')?.addEventListener('click', () => showToast('🔗 Redirecionando para o Google…'));
document.getElementById('btnGithub')?.addEventListener('click', () => showToast('🔗 Redirecionando para o GitHub…'));
