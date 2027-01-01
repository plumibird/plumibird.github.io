const $ = (s) => document.querySelector(s);
const API = 'https://plumi-api.glvs.workers.dev/v1/';
const KEY = 'plumi-pedido';
const brl = (c) => 'R$ ' + (c / 100).toFixed(2).replace('.', ',');
const label = (b, text) => { const n = [...b.childNodes].find((x) => x.nodeType === 3); if (n) n.data = text; else b.append(text); };
const store = {
  get() { try { const o = JSON.parse(localStorage.getItem(KEY)); return o && /^[0-9a-f]{16}$/.test(o.id) && /^[0-9a-f]{32}$/.test(o.t) ? o : null; } catch { return null; } },
  set(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); return true; } catch { return false; } },
};
async function api(path, body) {
  let r, d;
  try {
    r = await fetch(API + path, { ...(body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {}), signal: AbortSignal.timeout(20000) });
    d = await r.json();
  } catch { throw new Error('Sem resposta agora. Confira a internet e tente de novo.'); }
  if (!r.ok) throw Object.assign(new Error(d.error || 'Não deu certo agora. Tente de novo daqui a pouco.'), { code: d.code });
  return d;
}

async function buyPage() {
  const PLAN = { mes: '31x1', trimestre: '93x1', ano: '366x1', familia: '366x3' };
  const say = $('#b-s'), form = $('#b-form'), pay = $('#b-pay');
  const pick = PLAN[new URLSearchParams(location.search).get('plano')] || '366x1';
  form.querySelector(`[value="${pick}"]`).checked = true;
  const last = store.get();
  if (last) { $('#b-last').hidden = false; $('#b-last a').href = '/pedido#' + last.id + '.' + last.t; }
  let shop;
  try { shop = await api('shop'); } catch (e) { say.textContent = e.message; return; }
  for (const p of shop.plans) { const el = form.querySelector(`[data-price="${p.id}"]`); if (el) el.textContent = brl(p.price); }
  const total = () => { const p = shop.plans.find((x) => x.id === form.plano.value); label(pay, 'Pagar ' + brl(p.price)); };
  form.addEventListener('change', total);
  total();
  if (!shop.open) { $('#b-closed').hidden = false; pay.hidden = true; return; }
  let ref = null;
  try { const r = JSON.parse(localStorage.getItem('plumi-ref')); if (r && /^[a-z0-9_]{3,20}$/.test(r.p) && Date.now() - r.t < 30 * 864e5) ref = r.p; } catch {}
  if (ref) { $('#b-ref').textContent = 'Indicação: ' + ref; $('#b-ref').hidden = false; }
  $('#b-seller').textContent = 'Vendido por ' + shop.seller;
  $('#b-seller').hidden = false;
  pay.disabled = false;
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (pay.disabled) return;
    pay.disabled = true; say.textContent = ''; label(pay, 'Abrindo o pagamento...');
    try {
      const o = await api('order', { plan: form.plano.value, ...(ref ? { ref } : {}) });
      if (!store.set({ id: o.id, t: o.t })) throw new Error('Seu navegador bloqueou o armazenamento do site. Saia da aba anônima e tente de novo.');
      location.href = o.url;
    } catch (err) { say.textContent = err.message; pay.disabled = false; total(); }
  });
  addEventListener('pageshow', (e) => { if (e.persisted) { pay.disabled = false; total(); } });
}

async function orderPage() {
  const say = $('#o-s'), title = $('#o-t'), h = /^#([0-9a-f]{16})\.([0-9a-f]{32})$/.exec(location.hash);
  const o = h ? { id: h[1], t: h[2] } : store.get();
  if (!o) { title.textContent = 'Nenhum pedido aqui'; say.textContent = 'Abra esta página no mesmo navegador da compra, ou pelo link do pedido que você guardou.'; $('#o-buy').hidden = false; return; }
  if (h) store.set(o);
  const link = location.origin + '/pedido#' + o.id + '.' + o.t;
  history.replaceState(null, '', '/pedido#' + o.id + '.' + o.t);
  $('#o-id').textContent = o.id;
  const copy = (btn, text) => btn.addEventListener('click', async () => {
    const old = btn.dataset.t ||= btn.textContent.trim();
    try { await navigator.clipboard.writeText(text()); label(btn, 'Copiado'); setTimeout(() => label(btn, old), 1600); } catch { say.textContent = text(); }
  });
  let key = '';
  copy($('#o-copy'), () => key); copy($('#o-link'), () => link);
  const from = Date.now();
  let timer;
  async function load() {
    clearTimeout(timer);
    let s;
    try { s = await api('order/status', o); } catch (e) {
      say.textContent = e.message;
      if (e.code === 'bad_order') { title.textContent = 'Pedido não encontrado'; $('#o-buy').hidden = false; } else timer = setTimeout(load, 15000);
      return;
    }
    $('#o-plan').textContent = s.plan + ', ' + brl(s.price);
    $('#o-box').hidden = false;
    $('#o-again').hidden = s.status !== 'open';
    $('#o-key').hidden = s.status !== 'paid';
    $('#o-buy').hidden = !['expired', 'refunded'].includes(s.status);
    if (s.status === 'paid') {
      key = s.key;
      title.textContent = 'Pagamento confirmado!';
      say.textContent = 'Sua chave do Pro está pronta.';
      $('#o-code').textContent = s.key;
      $('#o-days').textContent = `${s.days} dias de Pro, contados de quando você ativar.` + (s.gift ? ` Já com ${s.gift} dias a mais pela indicação.` : '');
      return;
    }
    if (s.status === 'refunded') { title.textContent = 'Compra cancelada'; say.textContent = 'O pagamento foi devolvido ou a chave foi cancelada.'; return; }
    if (s.status === 'expired') { title.textContent = 'Esse pedido venceu'; say.textContent = 'Nenhum pagamento chegou. Se você pagou, fale com a gente no Discord com o número do pedido.'; return; }
    title.textContent = 'Esperando o pagamento';
    say.textContent = 'Assim que o pagamento for confirmado, a chave aparece aqui. Pode deixar esta página aberta.';
    timer = setTimeout(load, Date.now() - from < 600000 ? 6000 : 60000);
  }
  $('#o-again').addEventListener('click', load);
  addEventListener('hashchange', () => location.reload());
  load();
}

if ($('#b-form')) buyPage(); else orderPage();
