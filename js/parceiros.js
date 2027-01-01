import { PARTNERS as C } from './config.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const brl = (n) => 'R$ ' + n.toFixed(2).replace('.', ',');

const earn = (id) => Math.round(C.plans[id].price * (1 - C.feeRate) * C.plans[id].rate * 100) / 100;
const pct = (r) => Math.round(r * 100) + '%';
const rates = Object.values(C.plans).map((x) => x.rate), lo = Math.min(...rates), hi = Math.max(...rates);
const values = {
  rate: lo === hi ? pct(lo) : `${pct(lo)} a ${pct(hi)}`,
  days: String(C.releaseDays),
  link: String(C.linkDays || 30),
  bonus: 'R$ ' + C.firstSaleBonus,
  max: brl(Math.max(...Object.keys(C.plans).map(earn))),
};
for (const el of $$('[data-v]')) el.textContent = values[el.dataset.v];
for (const el of $$('[data-name]')) el.textContent = C.plans[el.dataset.name].name;
for (const el of $$('[data-price]')) el.textContent = brl(C.plans[el.dataset.price].price);
for (const el of $$('[data-rate]')) el.textContent = pct(C.plans[el.dataset.rate].rate);
for (const el of $$('[data-earn]')) el.textContent = brl(earn(el.dataset.earn));

const range = $('#sim-n');
const simulate = () => {
  const id = $('[name="sim-plan"]:checked').value, n = Number(range.value), sales = n === 1 ? '1 venda' : n + ' vendas';
  $('#sim-count').textContent = sales;
  $('#sim-total').textContent = brl(Math.round(earn(id) * n * 100) / 100);
  $('#sim-sub').textContent = `${sales} de ${C.plans[id].name}`;
  $('#sim-low').hidden = id === 'mes';
  $('#sim-low-total').textContent = brl(Math.round(earn('mes') * n * 100) / 100);
  $('#sim-low-sub').textContent = `${sales} de ${C.plans.mes.name}`;
  range.setAttribute('aria-valuetext', sales);
};
for (const el of [range, ...$$('[name="sim-plan"]')]) el.addEventListener('input', simulate);
simulate();

const form = $('#form'), send = $('#send'), label = $('#send-label'), status = $('#form-status');
const open = Boolean(C.FORM_ENDPOINT);
$('#form-closed').hidden = open;

const MSG = {
  nome: 'Escreva o seu nome.',
  redeTipo: 'Escolha a sua rede principal.',
  redeOutra: 'Escreva o nome da rede.',
  perfil: 'Falta preencher este campo.',
  formato: 'Marque pelo menos uma opção.',
  maior18: 'O programa é só pra maiores de 18 anos.',
  regras: 'Pra participar, precisa aceitar as regras.',
  privacidade: 'Pra enviar, precisa aceitar o aviso de privacidade.',
};
const CANAL = {
  whatsapp: { label: 'Seu WhatsApp, com DDD', type: 'tel', mode: 'tel', auto: 'tel', max: 24, pattern: '\\([1-9][1-9]\\) (9[0-9]{4}|[2-5][0-9]{3})-[0-9]{4}|\\+(?!55)[0-9 ]{8,20}', hint: '(11) 90000-0000', err: 'Confira o número, com DDD.' },
  email: { label: 'Seu e-mail', type: 'email', mode: 'email', auto: 'email', max: 160, pattern: '', hint: 'nome@exemplo.com', err: 'Escreva um e-mail válido, tipo nome@exemplo.com.' },
};
const contact = $('#f-contato'), typed = {};
const canalNow = () => $('[name="canal"]:checked', form).value;
let canal = 'whatsapp';
const phone = (raw) => {
  if (/^\s*\+(?!\s*55[\s(]*\d)/.test(raw)) return '+' + raw.replace(/[^\d ]/g, '').slice(0, 20);
  let d = raw.replace(/\D/g, '').replace(/^0+/, '');
  if (d.startsWith('55') && (raw.trim().startsWith('+') || d.length > 11)) d = d.slice(2);
  const cell = d[2] === '9', cut = cell ? 7 : 6;
  d = d.slice(0, cell ? 11 : 10);
  if (!d) return '';
  if (d.length < 3) return '(' + d;
  return '(' + d.slice(0, 2) + ') ' + d.slice(2, cut) + (d.length > cut ? '-' + d.slice(cut) : '');
};
contact.addEventListener('input', () => {
  if (canal !== 'whatsapp') return;
  const old = contact.value, after = old.slice(contact.selectionStart).replace(/\D/g, '').length;
  const now = phone(old);
  if (now === old) return;
  contact.value = now;
  let at = now.length;
  for (let left = after; left > 0 && at > 0; at--) if (/\d/.test(now[at - 1])) left--;
  contact.setSelectionRange(at, at);
});
const setCanal = () => {
  typed[canal] = contact.value;
  canal = canalNow();
  const c = CANAL[canal];
  $('#l-contato').textContent = c.label;
  contact.type = c.type;
  contact.inputMode = c.mode;
  contact.autocomplete = c.auto;
  contact.maxLength = c.max;
  if (c.pattern) contact.pattern = c.pattern; else contact.removeAttribute('pattern');
  contact.placeholder = c.hint;
  contact.value = typed[canal] || '';
  MSG.contato = c.err;
  contact.removeAttribute('aria-invalid');
  $('#e-contato').textContent = '';
};
for (const el of $$('[name="canal"]', form)) el.addEventListener('change', setCanal);
setCanal();
const NET = { Facebook: ['Link do seu perfil ou página', 'facebook.com/...'], 'Servidor do Discord': ['Link do convite do servidor', 'discord.gg/...'], 'Site ou blog': ['Link do site', 'seusite.com'] };
const net = $('#f-redeTipo'), other = $('#f-redeOutra'), user = $('#f-perfil'), userBox = $('#w-perfil');
const PAGES = ['channel', 'c', 'user', 'p', 'reel', 'reels', 'watch', 'shorts', 'share', 'video'];
const usesAt = () => !NET[net.value] && !/[/\s]/.test(user.value.trim());
const tidyUser = (full) => {
  if (!NET[net.value]) {
    let v = user.value.replace(/^\s*@+/, '');
    const m = full && /^(?:https?:\/\/)?(?:[\w-]+\.)+[a-z]{2,}\/@?([^/?#\s]+)/i.exec(v.trim());
    if (m && !PAGES.includes(m[1].toLowerCase())) v = m[1];
    if (v !== user.value) user.value = v;
  }
  userBox.classList.toggle('on', usesAt());
};
const setNet = () => {
  const [l, h] = NET[net.value] || ['Seu usuário', 'seuperfil'];
  $('#l-perfil').textContent = l;
  user.placeholder = h;
  other.disabled = net.value !== 'Outra';
  $('#w-outra').hidden = other.disabled;
  tidyUser(true);
};
net.addEventListener('change', setNet);
user.addEventListener('input', () => tidyUser(false));
user.addEventListener('blur', () => tidyUser(true));
setNet();
const formats = $$('[name="formato"]', form);
const checkFormats = () => {
  const ok = formats.some((el) => el.checked);
  $('#e-formato').textContent = ok ? '' : MSG.formato;
  return ok;
};
for (const el of formats) el.addEventListener('change', () => { if ($('#e-formato').textContent) checkFormats(); });
const fields = $$('[name]:not([type="radio"]):not([name="formato"])', form);
const valid = (el) => el.disabled || el.checkValidity() && (el.type === 'checkbox' || !el.required || el.value.trim() !== '');
const check = (el) => {
  const ok = valid(el), err = $('#e-' + el.name);
  el.setAttribute('aria-invalid', String(!ok));
  err.textContent = ok ? '' : MSG[el.name];
  return ok;
};
for (const el of fields) el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });

for (const el of fields) if (el.type !== 'checkbox') el.addEventListener('blur', () => { if (el.value.trim()) check(el); });
const notice = $('#privacidade');
$('a[href="#privacidade"]', form).addEventListener('click', (e) => { e.preventDefault(); notice.open = true; notice.scrollIntoView({ block: 'nearest' }); });

const steps = $$('[data-step]', form), back = $('#back'), last = steps.length - 1;
let at = 0, busy = false;
const redeText = () => (other.disabled ? net.value : other.value.trim()) + ': ' + (usesAt() ? '@' : '') + user.value.trim();
const formatText = () => formats.filter((el) => el.checked).map((el) => el.value).join(', ');
const paint = () => {
  label.textContent = busy ? 'Enviando...' : at === last ? 'Enviar inscrição' : 'Continuar';
  send.disabled = busy || !open;
  back.hidden = at === 0;
  back.disabled = busy;
};
const show = (n, move = true) => {
  at = n;
  steps.forEach((el, i) => { el.hidden = i !== n; });
  $('#prog-t').textContent = `Etapa ${n + 1} de ${steps.length}`;
  $('#prog-b').style.transform = `scaleX(${(n + 1) / steps.length})`;
  status.textContent = '';
  if (n === last) {
    $('#r-rede').textContent = redeText();
    $('#r-formato').textContent = formatText();
    $('#r-contato').textContent = $('#f-nome').value.trim() + ', ' + contact.value.trim();
  }
  paint();
  if (!move) return;
  const top = form.getBoundingClientRect().top;
  if (top < 90 || top > innerHeight / 2) form.scrollIntoView({ block: 'start' });
  $('.pt-step', steps[n]).focus({ preventScroll: true });
};
const go = (n) => { history.pushState({ step: n }, ''); show(n); };
const firstBad = (n) => {
  tidyUser(true);
  const bad = fields.filter((el) => steps[n].contains(el) && !check(el));
  if (steps[n].contains(formats[0]) && !checkFormats()) bad.unshift(formats[0]);
  return bad[0];
};
history.replaceState({ step: 0 }, '');
addEventListener('popstate', (e) => { const n = e.state?.step; if (n === undefined || busy) return; let k = 0; while (k < n && !firstBad(k)) k++; show(k); });
back.addEventListener('click', () => go(at - 1));
for (const el of $$('[data-go]', form)) el.addEventListener('click', () => go(Number(el.dataset.go)));
show(0, false);

const setBusy = (on) => {
  busy = on;
  form.setAttribute('aria-busy', String(on));
  paint();
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!open || busy) return;
  status.textContent = '';
  for (let n = 0; n <= at; n++) {
    const bad = firstBad(n);
    if (bad) { if (n !== at) show(n); bad.focus(); return; }
  }
  if (at < last) { go(at + 1); return; }
  const data = Object.fromEntries(fields.map((el) => [el.name, el.type === 'checkbox' ? el.checked : el.value.trim()]));
  data.canal = canal;
  data.rede = redeText();
  data.plano = formatText() + (data.plano ? '\n' + data.plano : '');
  for (const k of ['redeTipo', 'redeOutra', 'perfil']) delete data[k];
  setBusy(true);
  try {
    const r = await fetch(C.FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15000),
    });
    if (!r.ok) throw new Error(String(r.status));
    form.reset();
    show(0, false);
    location.href = '/obrigado#ok';
  } catch {
    status.textContent = 'Não deu pra confirmar o envio. O que você escreveu continua aqui: confira a internet e tente de novo.';
  } finally {
    setBusy(false);
  }
});
