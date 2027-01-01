const CONFIG = {
  released: true,
  download: '/baixar',
  shop: false,
  buyMonth: '',
  buyLife: '', buyFamily: '',
  buy: 'https://discord.gg/AX8AQD9GdT',
  contact: '',
};

document.documentElement.classList.add('js');
const EN = document.documentElement.lang.startsWith('en');
const L = (pt, en) => (EN ? en : pt);
const PT_ONLY = ['/anuncie', '/parceiros', '/parceiro', '/obrigado', '/comprar', '/pedido'];
const REF = {
  key: 'plumi-ref', days: 30, rx: /^[a-z0-9_]{3,20}$/,
  get() {
    try {
      const r = JSON.parse(localStorage.getItem(REF.key));
      if (r && REF.rx.test(r.p) && Date.now() - r.t < REF.days * 864e5) return r;
      localStorage.removeItem(REF.key);
    } catch {}
    return null;
  },
  set(r) { try { if (r) localStorage.setItem(REF.key, JSON.stringify(r)); else localStorage.removeItem(REF.key); } catch {} },
  async hit(k, p) {
    const r = await fetch('https://plumi-api.glvs.workers.dev/v1/ref', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ p, k }), keepalive: true });
    if (!r.ok) throw new Error(String(r.status));
    return (await r.json()).valid;
  },
  link(url) { const r = REF.get(); return r ? url + (url.includes('?') ? '&' : '?') + 'p=' + r.p : url; },
};
{
  const q = new URLSearchParams(location.search), p = (q.get('p') || '').toLowerCase();
  if (REF.rx.test(p)) {
    const old = REF.get();
    REF.set({ p, t: Date.now(), wait: 1, old: old && !old.wait && old.p !== p ? { p: old.p, t: old.t } : undefined });
    q.delete('p');
    history.replaceState(history.state, '', location.pathname + (q.size ? '?' + q : '') + location.hash);
  }
}
const PAGES = {baixar: 'download', novidades: 'changelog', privacidade: 'privacy', termos: 'terms'};
const ANCHORS = {baixar: 'download', precos: 'pricing', telas: 'screens', duvidas: 'faq', diversao: 'fun', destaques: 'highlights', confianca: 'trust', como: 'how', recursos: 'features', fundador: 'founders', comprar: 'buy', reembolso: 'refund', aviso: 'notice', conteudo: 'content'};
const flip = (o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [b, a]));
const swap = (s, map) => s.replace(/[a-z]+/, (w) => map[w] || w);
const enPath = (p) => { const q = p.replace(/\.html$/, ''); return PT_ONLY.includes(q) ? '/en/' : '/en' + swap(q, PAGES); };
const ptPath = (p) => swap(p.replace(/\.html$/, '').replace(/^\/en(\/|$)/, '/'), flip(PAGES));
const toLang = (en) => (en ? enPath(location.pathname) : ptPath(location.pathname)) + (/^#[a-z]+$/.test(location.hash) ? swap(location.hash, en ? ANCHORS : flip(ANCHORS)) : location.hash);
try {
  if (!localStorage.getItem('fb-lang') && !EN && !/^pt/i.test(navigator.language || 'pt') && !document.querySelector('meta[name="robots"][content="noindex"]')) location.replace(toLang(true));
} catch {}
if (CONFIG.contact) for (const el of document.querySelectorAll('[data-contact]')) { el.href = 'mailto:' + CONFIG.contact + '?subject=' + encodeURIComponent('Anunciar no Plumi'); el.removeAttribute('target'); }
if (CONFIG.released) for (const el of document.querySelectorAll('[data-soon]')) el.remove();
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

const P = {
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 010 10h-3"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  alert: '<path d="M12 4l9.5 16.5h-19z"/><path d="M12 10v4.5M12 17.5v.01"/>',
  bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6z"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  same: '<path d="M5 9.5h14M5 14.5h14"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 018 0v3"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
  ban: '<circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  gauge: '<path d="M4.5 17a8.5 8.5 0 1115 0"/><path d="M12 13l3.5-4"/>',
  broom: '<path d="M14 4l6 6"/><path d="M17 7l-6.5 6.5"/><path d="M10.5 13.5L4 20h8l1.5-4.5z"/>',
  wifi: '<path d="M2.5 9a14 14 0 0119 0"/><path d="M6 12.5a9 9 0 0112 0"/><path d="M9.5 16a4 4 0 015 0"/><path d="M12 19.5v.01"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  pulse: '<path d="M3 12h4l2.5-6 4 12L16 12h5"/>',
  brush: '<path d="M18.5 3.5l2 2-9 9-2-2z"/><path d="M9.5 12.5C7 12.5 5 14 5 16.5S3.5 20 3.5 20 8 20.5 10 18.5c1-1 1.2-3 1.5-4"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.4-7.5 10-7.5 10z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M10 10h4v4h-4zM9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3"/>',
  user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0114 0"/>',
  key: '<circle cx="8" cy="14" r="4"/><path d="M11 11l8-8M16 6l2 2M14 8l2 2"/>',
  gift: '<rect x="4" y="9" width="16" height="11" rx="2"/><path d="M12 9v11M4 13h16"/><path d="M12 9C9 9 7.5 4.5 10 4.5S12 9 12 9zM12 9c3 0 4.5-4.5 2-4.5S12 9 12 9z"/>',
  phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 00-2-2H6a2 2 0 00-2 2v8a2 2 0 002 2h2"/>',
};
const WIN = '<svg class="win" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 3h8.5v8.5H3zM12.5 3H21v8.5h-8.5zM3 12.5h8.5V21H3zM12.5 12.5H21V21h-8.5z"/></svg>';
const svg = (n) => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
for (const el of $$('[data-i]')) el.insertAdjacentHTML('afterbegin', svg(el.dataset.i));
const PHONE = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
if (PHONE) for (const el of $$('.btn[data-download], .btn[data-file]')) {
  el.textContent = el.matches('.btn-big') ? L('Mandar o link pro meu PC', 'Send the link to my PC') : L('Mandar pro PC', 'Send to PC');
  el.href = EN ? '/en/download' : '/baixar';
  for (const a of ['data-download', 'data-file', 'data-win']) el.removeAttribute(a);
  el.dataset.send = '';
}
async function sendToPc() {
  const url = REF.link(location.origin + (EN ? '/en/download' : '/baixar'));
  if (navigator.share) {
    try { await navigator.share({ title: 'Plumi', url }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(url); toast(L('Link copiado. Mande pra você e abra no PC.', 'Link copied. Send it to yourself and open it on your PC.')); }
  catch { toast(url); }
}
for (const el of $$('[data-win]')) el.insertAdjacentHTML('afterbegin', WIN);

if (CONFIG.contact) for (const el of $$('[data-contact]')) el.innerHTML = `<a href="mailto:${CONFIG.contact}">${CONFIG.contact}</a>`;

const DISCORD = 'https://discord.gg/AX8AQD9GdT';
const DC = '<svg class="i dci" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" stroke="none" d="M20.317 4.37a19.79 19.79 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.74 19.74 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028 14.09 14.09 0 001.226-1.994.076.076 0 00-.041-.106 13.11 13.11 0 01-1.872-.892.077.077 0 01-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 01.078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.009c.12.1.246.198.373.292a.077.077 0 01-.006.127 12.3 12.3 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.84 19.84 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>';
for (const a of $$('a.btn[data-discord]')) a.insertAdjacentHTML('afterbegin', DC);

let toastT;
function toast(msg, withDiscord = false) {
  let t = $('.toast');
  if (!t) { t = document.createElement('div'); t.className = 'toast'; t.setAttribute('role', 'status'); t.innerHTML = '<img src="/img/logo-64.png" alt=""><span></span>'; document.body.append(t); }
  t.querySelector('span').textContent = msg; t.querySelector('.tdc')?.remove();
  if (withDiscord) t.insertAdjacentHTML('beforeend', `<a class="tdc" href="${DISCORD}" target="_blank" rel="noopener">${DC}Discord</a>`);
  t.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), withDiscord ? 7000 : 4200);
}

(async () => {
  const r = REF.get();
  if (!r?.wait) return;
  try {
    if (!(await REF.hit('v', r.p))) { REF.set(r.old); return; }
    REF.set({ p: r.p, t: r.t });
    toast(L(`Você veio pela indicação de ${r.p}.`, `You came through ${r.p}'s link.`));
  } catch {}
})();

const FEATHER = ['#FF5EBF', '#FF3B30', '#FF6A00', '#FFA7C2', '#FFD9A8'];
function feathers(el, n = 16) {
  if (reduce || !el?.getBoundingClientRect) return;
  const r = el.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let i = 0; i < n; i++) {
    const f = document.createElement('span'); f.className = 'feather';
    f.style.cssText = `left:${x}px;top:${y}px;background:${FEATHER[i % FEATHER.length]}`;
    document.body.append(f);
    const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 110, rot = Math.random() * 720 - 360;
    f.animate([
      { transform: 'translate(-50%,-50%) scale(.4) rotate(0)', opacity: 1 },
      { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d - 40}px) scale(1) rotate(${rot / 2}deg)`, opacity: 1, offset: .55 },
      { transform: `translate(${Math.cos(a) * d * 1.2}px, ${Math.sin(a) * d + 90}px) scale(.8) rotate(${rot}deg)`, opacity: 0 },
    ], { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(.2,.6,.4,1)' }).onfinish = () => f.remove();
  }
}

const MOON = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/></svg>';
const SUN = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.5 12h-2M21.5 12h-2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/></svg>';
const topWrap = $('.top .wrap');
if (topWrap) {
  const tb = document.createElement('button'); tb.className = 'theme'; tb.type = 'button';
  const paint = () => { const dark = document.documentElement.dataset.theme === 'dark'; tb.innerHTML = dark ? SUN : MOON; tb.setAttribute('aria-label', dark ? L('Usar tema claro', 'Use light theme') : L('Usar tema escuro', 'Use dark theme')); };
  tb.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next; try { localStorage.setItem('fb-theme', next); } catch {}
    paint();
  });
  paint(); topWrap.insertBefore(tb, $('.btn', topWrap));
  topWrap.insertBefore(Object.assign(document.createElement('a'), { className: 'theme dc', href: DISCORD, target: '_blank', rel: 'noopener', ariaLabel: L('Discord do Plumi', 'Plumi on Discord'), title: L('Discord do Plumi', 'Plumi on Discord'), innerHTML: DC }), tb);
  const lang = Object.assign(document.createElement('a'), { className: 'theme lang', href: toLang(!EN), hreflang: EN ? 'pt-BR' : 'en', lang: EN ? 'pt-BR' : 'en', textContent: EN ? 'PT' : 'EN', title: EN ? 'Ver em português' : 'View in English' });
  lang.addEventListener('click', () => { lang.href = toLang(!EN); try { localStorage.setItem('fb-lang', EN ? 'pt' : 'en'); } catch {} });
  topWrap.insertBefore(lang, tb);
}

const ARR = '<svg class="i arr" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const PIU = EN ? ['Tweet! Take me?', "It's free!", 'Shall we?', 'Tweet!'] : ['Piu! Me leva?', 'É grátis!', 'Bora?', 'Piu!'];
$$('.btn').forEach((b, i) => {
  b.insertAdjacentHTML('afterbegin', '<span class="bg" aria-hidden="true"></span>');
  if (b.matches('.btn-big, .plan .btn-main, [data-buy]')) b.insertAdjacentHTML('beforeend', ARR);
  if (b.matches('[data-download], [data-file]')) b.insertAdjacentHTML('afterbegin', `<img class="peek" src="/img/logo-128.png" alt=""><span class="piu" aria-hidden="true">${PIU[i % PIU.length]}</span>`);
});

if (!reduce && matchMedia('(pointer: fine)').matches) $$('.btn-big').forEach((b) => {
  b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .12}px, ${(e.clientY - r.top - r.height / 2) * .22}px)`; });
  b.addEventListener('pointerleave', () => { b.style.transform = ''; });
});

document.addEventListener('click', (e) => {
  const SOON = L('Piu! O download abre no lançamento da versão 0.1.0 beta. Entra no Discord pra saber primeiro!', 'Tweet! Downloads open with the 0.1.0 beta launch. Join the Discord to hear first!');
  if (e.target.closest('[data-send]')) { e.preventDefault(); sendToPc(); return; }
  const fl = e.target.closest('[data-file]');
  if (fl) {
    feathers(fl);
    e.preventDefault();
    if (!CONFIG.released) toast(SOON, true);
    else betaAsk(fl.href);
  }
  const c = e.target.closest('[data-copy-text]');
  if (c) { navigator.clipboard?.writeText(c.dataset.copyText).then(() => { c.textContent = L('Copiado', 'Copied'); setTimeout(() => { c.textContent = L('Copiar', 'Copy'); }, 1600); }); }
  const d = e.target.closest('[data-download]');
  if (d) {
    feathers(d);
    if (CONFIG.download) { d.href = EN ? enPath(CONFIG.download) : CONFIG.download; return; }
    e.preventDefault(); toast(SOON, true);
  }
  const b = e.target.closest('[data-buy]');
  if (b) {
    const url = { life: CONFIG.buyLife, month: CONFIG.buyMonth, family: CONFIG.buyFamily }[b.dataset.buy];
    if (url) { b.href = url; return; }
    if (CONFIG.shop && !EN) { b.href = '/comprar?plano=' + ({ month: 'mes', family: 'familia' }[b.dataset.buy] || 'ano'); return; }
    const ref = REF.get();
    if (ref && CONFIG.buy) {
      const plan = { month: L('1 ou 3 meses', '1 or 3 months'), year: L('1 ano', '1 year'), family: L('Família', 'Family') }[b.dataset.buy] || '';
      b.href = CONFIG.buy; b.target = '_blank'; b.rel = 'noopener';
      const text = L(`Quero o Plumi Pro (${plan}). Indicação: ${ref.p}`, `I want Plumi Pro (${plan}). Referred by: ${ref.p}`);
      navigator.clipboard?.writeText(text).then(() => toast(L('Abrindo o Discord. Copiamos o seu pedido: abra um ticket e cole.', 'Opening Discord. We copied your order: open a ticket and paste it.')), () => toast(text));
      return;
    }
    if (CONFIG.buy) { b.href = CONFIG.buy; b.target = '_blank'; b.rel = 'noopener'; toast(L('Abrindo o Discord. Lá, abra um ticket pra comprar.', 'Opening Discord. Open a ticket there to buy.')); return; }
    e.preventDefault(); toast(L('A venda do Pro abre depois do beta. Entra no Discord pra saber quando abrir.', 'Pro sales open after the beta. Join the Discord to know when.'), true);
  }
});

(async function osNote() {
  const box = $('.os-note'); if (!box) return;
  const ua = navigator.userAgent, mobile = /Android|iPhone|iPad|Mobile/i.test(ua), mac = /Macintosh/.test(ua) && !mobile;
  let msg = '';
  if (mobile) msg = L('Você está no celular. O Plumi é pra PC com Windows 11. <button type="button" data-copy>Copiar o link</button> e abrir no PC depois.', 'You are on a phone. Plumi is for Windows 11 PCs. <button type="button" data-copy>Copy the link</button> and open it on your PC later.');
  else if (mac || /Linux/.test(ua) && !/Windows/.test(ua)) msg = L('O Plumi é só pra Windows 11. No Mac ou Linux ele não roda.', 'Plumi is for Windows 11 only. It does not run on Mac or Linux.');
  else if (/Windows/.test(ua) && navigator.userAgentData?.getHighEntropyValues) {
    try {
      const { platformVersion } = await navigator.userAgentData.getHighEntropyValues(['platformVersion']);
      const major = parseInt(platformVersion, 10);
      if (major > 0 && major < 13) msg = L('Parece que seu PC está no Windows 10. O Plumi foi testado só no Windows 11: no 10 ele abre e mostra o Raio-X, mas os ajustes ficam travados até a gente testar cada um.', 'Looks like your PC runs Windows 10. Plumi has only been tested on Windows 11: on 10 it opens and shows the X-Ray, but tweaks stay locked until we test each one.');
    } catch {  }
  }
  if (!msg) return;
  box.querySelector('span').innerHTML = msg; box.classList.add('show');
  box.querySelector('[data-copy]')?.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(REF.link(location.href.split('#')[0])); toast(L('Link copiado. É só abrir no PC.', 'Link copied. Just open it on your PC.')); }
    catch { toast(REF.link(location.href.split('#')[0])); }
  });
})();

const top = $('.top'), dock = $('.dock'), heroCta = $('.hero .cta-row'), finalCta = $('.final');
const onScroll = () => top?.classList.toggle('scrolled', scrollY > 8);
addEventListener('scroll', onScroll, { passive: true }); onScroll();
if (dock && heroCta) {
  const seen = { hero: true, final: false };
  const io = new IntersectionObserver((es) => {
    for (const e of es) seen[e.target === heroCta ? 'hero' : 'final'] = e.isIntersecting;
    dock.classList.toggle('show', !seen.hero && !seen.final);
  });
  io.observe(heroCta); if (finalCta) io.observe(finalCta);
}

if (!reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  $$('.rv, .stage').forEach((el) => io.observe(el));
} else $$('.rv, .stage').forEach((el) => el.classList.add('in'));

const tw = $('.tw');
if (tw) {
  const more = $('.tw-more', tw), sw = $('.switch', tw), note = $('.tw-toast', tw), msg = $('.tw-toast span', tw);
  more.addEventListener('click', () => { const o = tw.classList.toggle('open'); more.setAttribute('aria-expanded', o); });
  const set = (on) => {
    sw.setAttribute('aria-checked', on);
    note.hidden = false;
    msg.textContent = on ? L('Feito. Guardamos o valor de antes no Histórico.', 'Done. We saved the previous value in History.') : L('Voltou como era. Nada ficou pra trás.', 'Back to how it was. Nothing left behind.');
    $('.tw-toast button', tw).hidden = !on;
    if (on) feathers(sw, 12);
  };
  sw.addEventListener('click', () => set(sw.getAttribute('aria-checked') !== 'true'));
  $('.tw-toast button', tw).addEventListener('click', () => set(false));
}

const GAL = EN ? [
  ['raiox', 'X-Ray', '01-raiox', 'Looks at the PC and shows what to do', 'Memory, disk, startup, Windows and more. Each problem shows up with the fix right below it.', "If the PC is fine, Plumi says it's fine. It won't invent problems to sell you anything."],
  ['otimizar', 'Optimize', '19-otimizar-saber-mais', 'Every tweak explains what it does', 'When it helps, when it makes no difference, the risk, even the registry key it changes. You decide with your eyes open.', "No tweak promises FPS. If it won't help your PC, we tell you to leave it alone."],
  ['limpeza', 'Cleanup', '07-limpeza', 'Space back, with the list first', 'Temp files, caches, update leftovers. You see what goes and how much space it takes before anything is deleted.', 'Never deletes programs, documents or anything from the system. And never without showing the list.'],
  ['arquivos', 'Large files', '08-arquivos', "Find what's filling your disk", 'Searches your folders and tells you, file by file, whether it is safe to remove.', 'Windows and program folders are left out. Everything goes to the Recycle Bin, so you can get it back.'],
  ['rede', 'Internet', '09-rede', 'Understand your internet', 'DNS test, lag under load and Wi-Fi signal, explaining what each number means.', 'The test only uses the internet when you click. Nothing leaves the PC on its own.'],
  ['ovl', 'Overlays', '11-ovl-perf', 'CPU, memory and FPS on top of the game', 'A small transparent window in the corner, set up your way. FPS and frame time in Pro.', "Doesn't touch the game: it's a separate window on top. Nothing is injected into it.", true],
  ['perfis', 'Game Mode', '04-perfis', 'One click to play, another to go back', 'Ready-made profiles (Gaming, Work, Low-end PC) and a Game Mode that closes heavy stuff when the game opens.', 'You see the list of changes first. And undo everything with one click.', true],
  ['testes', 'Tests', '12-testes', 'Real measurements, before and after', 'Disk, processor, memory and internet measured on your PC. Each number comes with what it means.', 'We never show gains that were not measured. No "+87% performance".'],
  ['privacidade', 'Privacy', '15-privacidade', 'Fewer Windows ads and less tracking', "Advertising ID, activity history, Recall, tips and offers. Turn off what you don't want.", "We don't turn off antivirus, Defender or updates. Those protect you."],
  ['historico', 'History', '21-voltar-tudo', 'Every tweak can be undone', 'Every change is saved with its previous value. Undo one by one or all at once.', "What can't be undone (like emptying the Recycle Bin), the app warns about and asks first."],
] : [
  ['raiox', 'Raio-X', '01-raiox', 'Olha o PC e já mostra o que fazer', 'Memória, disco, inicialização, Windows e mais. Cada problema aparece com a solução logo embaixo.', 'Se o PC está bem, o Plumi diz que está bem. Não inventa problema pra você comprar nada.'],
  ['otimizar', 'Otimizar', '19-otimizar-saber-mais', 'Cada ajuste explica o que faz', 'Quando ajuda, quando não faz diferença, o risco e até a chave do registro que muda. Você decide de olhos abertos.', 'Nenhum ajuste promete FPS. Se não vai ajudar no seu PC, a gente avisa pra não mexer.'],
  ['limpeza', 'Limpeza', '07-limpeza', 'Espaço de volta, com a lista antes', 'Temporários, cache, restos de atualização. Você vê o que vai sair e quanto ocupa antes de apagar.', 'Nunca apaga programa, documento ou nada do sistema. E nunca sem mostrar a lista.'],
  ['arquivos', 'Arquivos grandes', '08-arquivos', 'Ache o que está enchendo o disco', 'Procura nas suas pastas e diz, arquivo por arquivo, se dá pra tirar com segurança.', 'Pasta do Windows e de programas fica de fora. Tudo vai pra Lixeira, dá pra recuperar.'],
  ['rede', 'Internet', '09-rede', 'Entenda sua internet', 'Teste de DNS, atraso sob carga e sinal do Wi-Fi, com explicação do que cada número quer dizer.', 'O teste só usa a internet quando você clica. Nada sai do PC sozinho.'],
  ['ovl', 'Sobreposições', '11-ovl-perf', 'CPU, memória e FPS por cima do jogo', 'Uma janelinha transparente no canto, do jeito que você montar. FPS e tempo de quadro no Pro.', 'Não mexe no jogo: é uma janela separada por cima. Nada é injetado nele.', true],
  ['perfis', 'Modo Jogo', '04-perfis', 'Um clique pra jogar, outro pra voltar', 'Perfis prontos (Jogar, Trabalhar, PC fraco) e Modo Jogo que fecha o que pesa quando o jogo abre.', 'Você vê a lista do que muda antes. E volta tudo com um clique.', true],
  ['testes', 'Testes', '12-testes', 'Medidas de verdade, antes e depois', 'Disco, processador, memória e internet medidos no seu PC. O número vem com o que ele quer dizer.', 'Não mostramos ganho que não foi medido. Sem "+87% de desempenho".'],
  ['privacidade', 'Privacidade', '15-privacidade', 'Menos propaganda e rastreio do Windows', 'ID de anúncio, histórico de atividade, Recall, dicas e ofertas. Desliga o que você não quer.', 'Não desligamos antivírus, Defender nem atualização. Isso protege você.'],
  ['historico', 'Histórico', '21-voltar-tudo', 'Ajuste tem volta', 'Cada mudança fica guardada com o valor de antes. Desfaz uma por uma ou tudo de uma vez.', 'O que não tem volta (como esvaziar a Lixeira), o app avisa e pergunta antes.'],
];
const tabs = $('.tabs'), gimg = $('.gal img'), gtxt = $('.gal-txt');
if (tabs && gimg) {
  tabs.innerHTML = '<span class="pill" aria-hidden="true"></span>' + GAL.map(([id, label, , , , , pro], i) => `<button role="tab" id="t-${id}" aria-controls="gal-panel" aria-selected="${i === 0}" data-id="${id}">${label}${pro ? '<span class="pro">PRO</span>' : ''}</button>`).join('');
  const SHOT_V = '44a86d9f';
  const shotDir = EN ? '/img/en/' : '/img/';
  GAL.forEach(([, , img]) => { const im = new Image(); im.src = `${shotDir}${img}.jpg?v=${SHOT_V}`; });
  const pill = $('.pill', tabs);
  const movePill = () => { const b = $('[aria-selected="true"]', tabs); if (!b) return; Object.assign(pill.style, { left: b.offsetLeft + 'px', top: b.offsetTop + 'px', width: b.offsetWidth + 'px', height: b.offsetHeight + 'px' }); };
  movePill(); addEventListener('resize', movePill);
  const show = async (id) => {
    const g = GAL.find((x) => x[0] === id); if (!g) return;
    $$('button', tabs).forEach((b) => b.setAttribute('aria-selected', b.dataset.id === id)); movePill();
    if (!reduce) { gimg.classList.add('fade'); gtxt.classList.add('fade'); await new Promise((r) => setTimeout(r, 200)); }
    gimg.src = `${shotDir}${g[2]}.jpg?v=${SHOT_V}`; gimg.alt = L(`Tela ${g[1]} do Plumi: ${g[3]}`, `Plumi ${g[1]} screen: ${g[3]}`);
    gtxt.innerHTML = `<h3>${g[3]}</h3><p>${g[4]}</p><div class="honest"><b>${svg('shield')}${L('Sem enrolação', 'No fluff')}</b>${g[5]}</div>`;
    gimg.classList.remove('fade'); gtxt.classList.remove('fade');
  };
  tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.id); });
  tabs.addEventListener('keydown', (e) => {
    if (!['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
    const bs = $$('button', tabs), i = bs.findIndex((b) => b.getAttribute('aria-selected') === 'true');
    const n = bs[(i + (e.key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length]; n.focus(); show(n.dataset.id);
  });
}

const rot = $('.rot');
if (rot && !reduce) {
  const items = $$('span', rot); let k = 0;
  items[0].classList.add('on');
  setInterval(() => {
    if (document.hidden) return;
    const cur = items[k]; k = (k + 1) % items.length; const nxt = items[k];
    cur.classList.replace('on', 'out'); nxt.classList.remove('out'); nxt.classList.add('on');
    setTimeout(() => cur.classList.remove('out'), 700);
  }, 2600);
} else rot?.querySelector('span')?.classList.add('on');

const LINES = EN ? ['Hi! Want to take a look?', "I don't promise FPS. I promise the truth.", 'Every tweak here can be undone!', 'Tweet!', 'Antivirus? It stays on.', 'Your PC, your rules.'] : ['Oi! Bora dar uma olhada?', 'Não prometo FPS. Prometo verdade.', 'Ajuste aqui tem volta!', 'Piu!', 'Antivírus? Fica ligado.', 'Seu PC, suas regras.'];
const mascot = $('.mascot');
if (mascot) {
  const say = $('.say', mascot); let j = 0;
  mascot.addEventListener('click', () => {
    j = (j + 1) % LINES.length; say.textContent = LINES[j];
    say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop');
    mascot.classList.remove('hop'); void mascot.offsetWidth; mascot.classList.add('hop');
    feathers(mascot, 10);
  });
}
$$('.final .logo').forEach((l) => l.addEventListener('click', () => feathers(l, 22)));

const nums = $$('.facts b');
if (nums.length && !reduce && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const el = e.target, end = +el.dataset.n || +el.textContent, t0 = performance.now();
    const tick = (t) => { const p = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); };
    el.dataset.n = end; requestAnimationFrame(tick);
  }), { threshold: .6 });
  nums.forEach((n) => io.observe(n));
}

for (const b of $$('.ad-colors [data-color]')) b.addEventListener('click', () => {
  const ad = $('.ad-demo .adx'); if (!ad) return;
  ad.dataset.c = b.dataset.color;
  for (const o of $$('.ad-colors [data-color]')) { o.classList.toggle('on', o === b); o.setAttribute('aria-pressed', String(o === b)); }
});

const clq = $('#cl-q');
if (clq) clq.addEventListener('input', () => {
  const q = clq.value.trim().toLowerCase();
  let any = false;
  for (const item of $$('.tl-item')) {
    let hit = 0;
    for (const li of $$('.tl-body li', item)) { const ok = !q || li.dataset.q.includes(q); li.hidden = !ok; if (ok) hit++; }
    const name = item.querySelector('.tl-name').textContent.toLowerCase();
    if (q && !hit && name.includes(q)) { for (const li of $$('.tl-body li', item)) li.hidden = false; hit = 1; }
    for (const g of $$('.tl-group', item)) g.hidden = !$('li:not([hidden])', g);
    item.hidden = !hit; if (hit) any = true;
    if (q && hit) item.querySelector('details').open = true;
  }
  $('#cl-empty').hidden = any;
});
const clNav = $$('.cl-nav a');
if (clNav.length) {
  const items = $$('.tl-item'), nav = $('.cl-nav ol');
  const mark = (id) => { for (const a of clNav) { const on = a.hash === '#' + id; if (on === a.classList.contains('on')) continue; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on && nav.scrollWidth > nav.clientWidth) nav.scrollTo({ left: a.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' }); } };
  const show = (hash) => { const it = document.getElementById(hash.slice(1)); if (it?.matches('.tl-item')) { $('details', it).open = true; it.hidden = false; } };
  let held = 0;
  const spy = () => { if (performance.now() < held) return; const seen = items.filter((i) => !i.hidden), end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    const cur = end ? seen.at(-1) : seen.filter((i) => i.getBoundingClientRect().top < 180).at(-1) || seen[0]; if (cur) mark(cur.id); };
  for (const a of [...clNav, ...$$('.nb-link')]) a.addEventListener('click', () => { show(a.hash); held = performance.now() + 900; mark(a.hash.slice(1)); });
  addEventListener('scroll', spy, { passive: true });
  if (location.hash) { show(location.hash); document.getElementById(location.hash.slice(1))?.scrollIntoView(); }
  spy();
}

const calc = $('.calc');
if (calc) {
  const brl = (n) => 'R$ ' + (Number.isInteger(n) ? n : n.toFixed(2).replace('.', ','));
  const NAMES = { raiox: 'Raio-X', varredura: 'Varredura', otimizar: 'Otimizar', limpeza: 'Limpeza' };
  let order = '';
  const upd = () => {
    const sel = $$('input[name="sl"]:checked', calc), wk = +($('input[name="wk"]:checked', calc)?.value || 1), ex = $('#ex', calc).checked;
    const sum = sel.reduce((t, el) => t + +el.dataset.price, 0), all = sel.length === 4;
    const total = sum * (all ? 0.75 : 1) * (wk === 4 ? 3 : 1) * (ex ? 2 : 1), was = sum * wk * (ex ? 2 : 1);
    const names = sel.map((el) => NAMES[el.value]).join(', ');
    $('#t-total').textContent = sel.length ? brl(total) : 'R$ 0';
    $('#t-was').hidden = !(sel.length && was > total); $('#t-was').textContent = brl(was);
    $('#t-sub').textContent = sel.length ? `${names} · ${wk === 4 ? '4 semanas' : '1 semana'}${ex ? ' · exclusivo' : ''}` : 'Escolha pelo menos uma tela';
    $('#t-save').hidden = !(sel.length && was > total); $('#t-save').textContent = `Você economiza ${brl(was - total)}`;
    $('#t-cta').classList.toggle('off', !sel.length);
    order = `Oi! Quero anunciar no Plumi.\nTelas: ${names}\nTempo: ${wk === 4 ? '4 semanas' : '1 semana'}\nExclusivo: ${ex ? 'sim' : 'não'}\nTotal pela calculadora: ${brl(total)}`;
    if (CONFIG.contact) $('#t-cta').href = 'mailto:' + CONFIG.contact + '?subject=' + encodeURIComponent('Anunciar no Plumi') + '&body=' + encodeURIComponent(order);
  };
  calc.addEventListener('change', upd); upd();
  $('#t-cta').addEventListener('click', (e) => {
    if (!$$('input[name="sl"]:checked', calc).length) { e.preventDefault(); return; }
    if (navigator.clipboard) navigator.clipboard.writeText(order).catch(() => {});
  });
}

function betaAsk(href) {
  const T = EN ? '/en/terms' : '/termos', P = EN ? '/en/privacy' : '/privacidade';
  let d = $('#beta-ask');
  if (!d) {
    d = document.createElement('dialog'); d.id = 'beta-ask'; d.className = 'ask'; d.setAttribute('aria-labelledby', 'ask-t');
    d.innerHTML = `<form method="dialog">
      <span class="ask-tag">${L('Versão beta', 'Beta version')}</span>
      <h2 id="ask-t">${L('Antes de baixar', 'Before you download')}</h2>
      <ul>
        <li>${L('O Plumi está em <b>beta</b>: ainda pode ter erro. Cada ajuste mostra o risco e tem volta, mas quem decide o que aplicar é você.', 'Plumi is in <b>beta</b>: there may still be bugs. Every change shows its risk and can be undone, but you decide what to apply.')}</li>
        <li>${L('O app é oferecido como está, sem garantia. Antes de ajuste sensível, aceite o ponto de restauração que o app oferece e guarde cópia dos seus arquivos importantes.', 'The app is provided as is, with no warranty. Before a sensitive change, accept the restore point the app offers and keep a backup of your important files.')}</li>
        <li>${L('Baixe só por este site. Cópia de outro lugar pode vir alterada e não é do Plumi.', 'Only download from this site. Copies from anywhere else may be modified and are not Plumi.')}</li>
      </ul>
      <label class="ask-ok"><input type="checkbox" id="ask-agree"><span>${L(`Li e aceito os <a href="${T}" target="_blank">Termos de uso</a> e a <a href="${P}" target="_blank">Privacidade</a>.`, `I have read and accept the <a href="${T}" target="_blank">Terms of use</a> and the <a href="${P}" target="_blank">Privacy policy</a>.`)}</span></label>
      <div class="ask-row"><button class="btn btn-main" value="ok" id="ask-go" disabled>${L('Baixar o Plumi', 'Download Plumi')}</button><button class="btn btn-ghost" value="no">${L('Agora não', 'Not now')}</button></div>
    </form>`;
    document.body.append(d);
    $$('.btn', d).forEach((b) => b.insertAdjacentHTML('afterbegin', '<span class="bg" aria-hidden="true"></span>'));
    $('#ask-agree', d).addEventListener('change', (e) => { $('#ask-go', d).disabled = !e.target.checked; });
    d.addEventListener('click', (e) => { if (e.target === d) d.close('no'); });
    d.addEventListener('close', () => {
      if (d.returnValue !== 'ok') return;
      try { localStorage.setItem('fb-terms', '2026-12-23'); } catch {}
      const ref = REF.get();
      if (ref) REF.hit('d', ref.p).catch(() => {});
      location.href = d.dataset.href;
      toast(L('Piu! Baixando. Se o Windows avisar, é só seguir os passos aqui embaixo.', 'Tweet! Downloading. If Windows shows a warning, just follow the steps below.'));
    });
  }
  d.dataset.href = href; d.returnValue = '';
  $('#ask-agree', d).checked = false; $('#ask-go', d).disabled = true;
  d.showModal();
}

$$('.faq details').forEach((d) => d.addEventListener('toggle', () => { if (d.open) feathers(d.querySelector('summary .i') || d.querySelector('summary'), 7); }));
const faqCalm = matchMedia('(prefers-reduced-motion: reduce)');
$$('.faq details').forEach((d) => {
  const s = d.querySelector('summary'); let anim = null;
  s.addEventListener('click', (e) => {
    if (faqCalm.matches) return;
    e.preventDefault();
    const closing = d.open && !d.classList.contains('faq-closing');
    const from = d.offsetHeight;
    if (anim) anim.cancel();
    d.classList.toggle('faq-closing', closing);
    if (!closing) d.open = true;
    const to = closing ? s.offsetHeight : d.scrollHeight;
    d.style.overflow = 'hidden';
    anim = d.animate({ height: [from + 'px', to + 'px'] }, { duration: closing ? 380 : 520, easing: closing ? 'cubic-bezier(.4,0,.2,1)' : 'cubic-bezier(.22,1.2,.36,1)' });
    anim.onfinish = () => { anim = null; d.style.overflow = ''; if (closing) { d.open = false; d.classList.toggle('faq-closing', false); } };
    anim.oncancel = () => { d.style.overflow = ''; };
  });
});
