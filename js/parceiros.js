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
  $('#sim-sub').textContent = `${sales} do Pro ${C.plans[id].name} x ${brl(earn(id))}`;
  range.setAttribute('aria-valuetext', sales);
};
for (const el of [range, ...$$('[name="sim-plan"]')]) el.addEventListener('input', simulate);
simulate();

const form = $('#form'), send = $('#send'), label = $('#send-label'), status = $('#form-status');
const open = Boolean(C.FORM_ENDPOINT);
$('#form-closed').hidden = open;
send.disabled = !open;

const MSG = {
  nome: 'Escreva o seu nome.',
  rede: 'Escreva o link ou o @ da sua rede principal.',
  plano: 'Conte em uma frase como pretende divulgar.',
  maior18: 'O programa é só pra maiores de 18 anos.',
  regras: 'Pra participar, precisa aceitar as regras.',
  privacidade: 'Pra enviar, precisa aceitar o aviso de privacidade.',
};
const CANAL = {
  whatsapp: { label: 'Seu WhatsApp, com DDD', type: 'tel', mode: 'tel', auto: 'tel', max: 24, pattern: '[0-9+\\(\\)\\s.\\-]{8,24}', hint: '(11) 90000-0000', err: 'Confira o número, com DDD.' },
  discord: { label: 'Seu usuário do Discord', type: 'text', mode: 'text', auto: 'off', max: 38, pattern: '@?[A-Za-z0-9._]{2,32}(#[0-9]{4})?', hint: 'seu.usuario', err: 'Escreva o seu usuário do Discord, não o apelido.' },
  email: { label: 'Seu e-mail', type: 'email', mode: 'email', auto: 'email', max: 160, pattern: '', hint: 'nome@exemplo.com', err: 'Escreva um e-mail válido, tipo nome@exemplo.com.' },
};
const contact = $('#f-contato'), typed = {};
const canalNow = () => $('[name="canal"]:checked', form).value;
let canal = 'whatsapp';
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
const fields = $$('[name]:not([type="radio"])', form);
const valid = (el) => el.checkValidity() && (el.type === 'checkbox' || el.value.trim() !== '');
const check = (el) => {
  const ok = valid(el), err = $('#e-' + el.name);
  el.setAttribute('aria-invalid', String(!ok));
  err.textContent = ok ? '' : MSG[el.name];
  return ok;
};
for (const el of fields) el.addEventListener(el.type === 'checkbox' ? 'change' : 'input', () => { if (el.getAttribute('aria-invalid') === 'true') check(el); });

for (const el of fields) if (el.type !== 'checkbox') el.addEventListener('blur', () => { if (el.value.trim()) check(el); });
const notice = $('#privacidade');
$('a[href="#privacidade"]', form).addEventListener('click', () => { notice.open = true; });

let busy = false;
const setBusy = (on) => {
  busy = on;
  form.setAttribute('aria-busy', String(on));
  send.disabled = on;
  label.textContent = on ? 'Enviando...' : 'Enviar inscrição';
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!open || busy) return;
  status.textContent = '';
  const bad = fields.filter((el) => !check(el));
  if (bad.length) { bad[0].focus(); return; }
  const data = Object.fromEntries(fields.map((el) => [el.name, el.type === 'checkbox' ? el.checked : el.value.trim()]));
  data.canal = canal;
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
    form.hidden = true;
    $('#form-done').hidden = false;
    $('#form-done').focus();
  } catch {
    status.textContent = 'Não deu pra confirmar o envio. O que você escreveu continua aqui: confira a internet e tente de novo.';
  } finally {
    setBusy(false);
  }
});
