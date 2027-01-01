const $ = (s) => document.querySelector(s);
const brl = (c) => 'R$ ' + (c / 100).toFixed(2).replace('.', ',');
const label = (b, text) => { const n = [...b.childNodes].find((x) => x.nodeType === 3); if (n) n.data = text; else b.append(text); };
const day = (t) => new Date(t * 1000).toLocaleDateString('pt-BR');

const state = (s) => {
  if (s.cancelled) return 'Cancelada';
  if (s.paid) return 'Paga em ' + day(s.paid);
  return s.free * 1000 <= Date.now() ? 'Liberada' : 'Libera em ' + day(s.free);
};
const OPTIONS = ['', 'Participação', 'Vídeo dedicado', 'Parceiro fixo'];
const row = (s) => {
  const li = document.createElement('li'), left = document.createElement('span'), right = document.createElement('span');
  const add = (to, tag, text) => to.append(Object.assign(document.createElement(tag), { textContent: text }));
  add(left, 'b', s.plan);
  add(left, 'small', day(s.created) + (s.bonus ? ' · com bônus de ' + brl(s.bonus) : ''));
  add(right, 'b', brl(s.earn + s.bonus));
  add(right, 'small', state(s));
  li.classList.toggle('off', s.cancelled);
  li.append(left, right);
  return li;
};

async function load() {
  const t = location.hash.slice(1), say = $('#me-s');
  $('#me').hidden = true;
  if (!/^[0-9a-f]{32}$/.test(t)) { say.textContent = 'Abra esta página pelo link que você recebeu quando entrou na turma.'; return; }
  say.textContent = 'Carregando seus números...';
  let r, me;
  try {
    r = await fetch('https://plumi-api.glvs.workers.dev/v1/partner/me', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ t }), signal: AbortSignal.timeout(15000) });
    me = await r.json();
  } catch { say.textContent = 'Não deu pra carregar agora. Confira a internet e abra de novo.'; return; }
  if (!r.ok) { say.textContent = me.error || 'Não deu pra carregar agora. Tente de novo daqui a pouco.'; return; }
  const link = location.origin + '/?p=' + me.code;
  $('#me-t').textContent = 'Oi, ' + me.code + '!';
  say.textContent = me.on ? 'Aqui estão os números do seu link.' + (OPTIONS[me.level] ? ' Sua opção: ' + OPTIONS[me.level] + '.' : '') : 'Seu link está pausado: ele não conta visitas nem vendas novas.';
  $('#me-link').textContent = link.replace('https://', '');
  for (const k of ['visits', 'downloads', 'sales']) $('#n-' + k).textContent = me[k].toLocaleString('pt-BR');
  for (const k of ['waiting', 'ready', 'paid']) $('#n-' + k).textContent = brl(me[k]);
  const list = $('#me-list');
  list.replaceChildren(...me.list.map(row));
  if (!me.list.length) list.append(Object.assign(document.createElement('li'), { textContent: 'Nenhuma venda ainda.' }));
  $('#me-copy').onclick = async (e) => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText(link); label(b, 'Copiado'); setTimeout(() => label(b, 'Copiar link'), 1600); } catch { $('#me-link').textContent = link; }
  };
  $('#me').hidden = false;
}
addEventListener('hashchange', load);
load();
