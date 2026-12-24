import { faceHtml, FACES } from './faces.js?v=2';
import { medalSvg, insSvg } from './badges.js?v=2';
const API = "https://plumi-api.glvs.workers.dev";
const ACH = {"scan1":["Primeiro olhar","Fez a primeira varredura.","bronze"],"scan10":["Olho de águia","Fez 10 varreduras.","prata"],"week2":["Semana em dia","Varreu o PC 2 semanas seguidas.","bronze"],"week4":["Cuidador","Varreu o PC 4 semanas seguidas.","prata"],"week12":["Guardião do PC","Varreu o PC 12 semanas seguidas.","ouro"],"clean":["PC nos trinques","Terminou uma varredura sem nada pendente.","prata"],"fix1":["Primeiro ajuste","Ligou o primeiro ajuste.","bronze"],"fix10":["Mão na massa","Ligou 10 ajustes.","prata"],"undo1":["Tudo tem volta","Desfez um ajuste. Sem medo!","bronze"],"gb1":["Faxina","Liberou 1 GB de espaço.","bronze"],"gb10":["Faxina pesada","Liberou 10 GB de espaço.","prata"],"gb50":["Disco zerado","Liberou 50 GB de espaço.","ouro"],"test1":["Cientista","Rodou um teste de desempenho.","bronze"],"test5":["Laboratório","Rodou 5 testes. Medir é melhor que achar!","prata"],"restore":["Rede de segurança","Criou um ponto de restauração.","prata"],"days30":["Amigo de longa data","Usa o Plumi há 30 dias.","prata"],"share":["Espalhou a palavra","Salvou ou copiou a imagem do seu Selo Plumi.","bronze"],"turma":["Da turma","Entrou na comunidade do Plumi no Discord.","bronze"],"play":["Bora jogar","Ligou o Modo Jogo ou um perfil.","bronze"],"ovl":["Painel no jogo","Ligou uma sobreposição.","bronze"],"dns":["Atalho na internet","Trocou o DNS (e sabe que tem volta).","bronze"],"cor":["Do meu jeito","Trocou a cor do Plumi.","bronze"],"owl":["Coruja","Abriu o Plumi de madrugada.","especial"],"secret":["Achou o segredo","Descobriu o código escondido.","especial"]};
const INS = {"founder":["Fundador","Apoiou o Plumi com o Pro durante o beta."],"beta":["Voou no beta","Usou o Plumi antes da versão 1.0."],"sub":["Apoiador","Assina o Plumi Pro. O coração muda de cor com 1, 3, 6 e 12 meses seguidos."],"lenda":["Lenda","Pegou todas as conquistas, até as secretas."],"veterano":["Veterano","Usa o Plumi há 1 ano."],"bug":["Caçador de bug","Achou um bug e avisou no Discord."],"ideia":["Ideia que virou função","Deu uma ideia que entrou no Plumi."],"criador":["Criador de conteúdo","Fez vídeo ou post sobre o Plumi."],"equipe":["Equipe Plumi","Faz parte de quem constrói o Plumi."]};
const ACH_XP = { bronze: 10, prata: 25, ouro: 50, especial: 30 };
const LEVELS = [[0, 'Ovo'], [20, 'Filhote'], [60, 'Pena nova'], [120, 'Voador'], [200, 'Gavião'], [300, 'Águia'], [420, 'Lenda']];
const AVA_TINT = [['classico', 'Rosa', ''], ['sol', 'Pôr do sol', 'hue-rotate(28deg) saturate(1.15)'], ['uva', 'Uva', 'hue-rotate(-75deg)'],
  ['menta', 'Menta', 'hue-rotate(135deg) saturate(.9)'], ['ceu', 'Céu', 'hue-rotate(195deg)'], ['ouro', 'Dourado', 'sepia(1) saturate(3.2) hue-rotate(-12deg) brightness(1.05)'], ['noite', 'Noite', 'grayscale(1) contrast(1.25) brightness(.9)']];
const ACCENTS = [['rosa', 'Rosa', '#FF5EBF'], ['laranja', 'Pôr do sol', '#FF7A2E'], ['roxo', 'Roxo', '#8F6BFF'], ['verde', 'Verde', '#22C383'], ['azul', 'Azul', '#3D8BFF']];
document.documentElement.classList.add('js');
const EN = !/^pt/i.test(navigator.language || 'pt');
const T = EN ? { lvl: 'Level', info: 'Info', noAch: 'No achievements yet.', since: 'Using Plumi since', ins: 'Badges', ach: 'Achievements', scans: 'scans', weeks: 'weeks in a row', freed: 'freed', applies: 'tweaks', none: 'No badges yet.', nf: 'Profile not found', nfT: 'This profile does not exist or is not public.', off: 'Could not load the profile. Try again in a bit.', cta: 'Want yours? Get Plumi', copy: 'Copy link', copied: 'Link copied', life: 'Lifetime supporter', lifeD: 'Has Plumi Pro forever.', months: (n) => `Supporter · ${n} month${n === 1 ? '' : 's'}`, sub: 'Supporter' }
  : { lvl: 'Nível', info: 'Informações', noAch: 'Nenhuma conquista ainda.', since: 'Usa o Plumi desde', ins: 'Insígnias', ach: 'Conquistas', scans: 'varreduras', weeks: 'semanas seguidas', freed: 'liberados', applies: 'ajustes', none: 'Sem insígnias ainda.', nf: 'Perfil não encontrado', nfT: 'Esse perfil não existe ou não está público.', off: 'Não deu pra carregar o perfil. Tente de novo daqui a pouco.', cta: 'Quer o seu? Baixe o Plumi', copy: 'Copiar link', copied: 'Link copiado', life: 'Apoiador vitalício', lifeD: 'Tem o Plumi Pro pra sempre.', months: (n) => `Apoiador · ${n} ${n === 1 ? 'mês' : 'meses'}`, sub: 'Apoiador' };
if (EN) { const f = document.getElementById('pp-foot'); f.querySelector('.pp-made').textContent = 'Made with Plumi · the Windows optimizer that tells the truth'; f.querySelector('#pp-copy span').textContent = 'Copy link'; const g = f.querySelector('.pp-get'); g.lastChild.textContent = 'Get it free'; g.querySelector('.piu').textContent = 'Tweet! Take me?'; }
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const word = (v) => (typeof v === 'string' && /^[a-z]{1,16}$/.test(v) ? v : '');
const fmtBytes = (b) => { const u = ['B', 'KB', 'MB', 'GB', 'TB']; let i = 0; b = +b || 0; while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; } return (i ? b.toFixed(b < 10 ? 1 : 0) : b) + ' ' + u[i]; };
const day = (t) => new Date(t * 1000).toLocaleDateString(EN ? 'en-US' : 'pt-BR');
const ORDER = ['equipe', 'founder', 'sub', 'lenda', 'veterano', 'bug', 'ideia', 'criador', 'beta'];
function insLook(id, p) {
  if (id !== 'sub') return { art: id, color: id, name: INS[id]?.[0] || id };
  if (p.life) return { art: 'life', color: 'life', name: T.life, desc: T.lifeD };
  const m = +p.subM || 0, k = m >= 12 ? 12 : m >= 6 ? 6 : m >= 3 ? 3 : 1;
  return { art: 'sub', color: 'sub' + k, name: m >= 1 ? T.months(m) : T.sub };
}
function level(got) {
  const xp = Object.keys(got).filter((id) => ACH[id]).reduce((n, id) => n + (ACH_XP[ACH[id][2]] || 0), 0);
  let i = 0; while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
  return { i, name: LEVELS[i][1] };
}
function view(p) {
  const ring = (ACCENTS.find(([v]) => v === word(p.ring)) || ACCENTS[0])[2];
  const tint = (AVA_TINT.find((x) => x[0] === word(p.tint)) || AVA_TINT[0])[2];
  const face = FACES.some((x) => x[0] === word(p.ava)) ? p.ava : 'classico';
  const lv = p.level && Number.isInteger(p.level.i) && LEVELS[p.level.i] ? p.level.i : 0;
  const tabs = [];
  if (p.ins) {
    const ins = ORDER.filter((id) => p.ins[id] && INS[id]);
    tabs.push(['ins', T.ins, ins.length, ins.length ? `<ul class="pp-ins">${ins.map((id) => { const l = insLook(id, p); return `<li>${insSvg(l.art, l.color)}<div><b>${esc(l.name)}</b><span>${esc(l.desc || INS[id][1])}</span></div></li>`; }).join('')}</ul>` : `<p class="pp-muted">${T.none}</p>`]);
  }
  if (p.got) {
    const got = p.got, ach = Object.keys(got).filter((id) => ACH[id]).sort((a, b) => got[a] - got[b]), total = +p.total || Object.keys(ACH).length;
    tabs.push(['ach', T.ach, `${ach.length}/${total}`, `<span class="pp-bar" aria-hidden="true"><i style="--p:${Math.min(1, ach.length / total)}"></i></span>
      ${ach.length ? `<ul class="pp-ach">${ach.map((id) => `<li>${medalSvg(id, ACH[id][2])}<div><b>${esc(ACH[id][0])}</b><span>${esc(ACH[id][1])}</span></div></li>`).join('')}</ul>` : `<p class="pp-muted">${T.noAch}</p>`}`]);
  }
  if (p.st || p.since) {
    const st = p.st || {}, row = (t, v) => `<li><span>${t}</span><b>${esc(v)}</b></li>`;
    tabs.push(['info', T.info, '', `<ul class="pp-info">${p.st ? row(T.scans, st.scans || 0) + row(T.weeks, st.best || 0) + row(T.freed, fmtBytes(st.freed)) : ''}${p.since ? row(T.since, day(p.since)) : ''}</ul>`]);
  }
  return `<article class="pp-card" style="--ring:${ring}">
    <div class="pp-banner" aria-hidden="true"><i></i><i></i><i></i></div>
    <div class="pp-head"><span class="pp-ava" style="${tint ? '--tint:' + tint : ''}">${faceHtml(face)}</span>
      <div class="pp-who"><h1>${esc(p.name)}</h1><p><span>@${esc(p.handle)}</span><span class="pp-lvl">${T.lvl} ${lv + 1} · ${esc(LEVELS[lv][1])}</span></p></div></div>
    ${tabs.length ? `<div class="pp-tabs" role="tablist" aria-label="${T.ins}">${tabs.map(([k, n, c], i) => `<button role="tab" id="t-${k}" aria-controls="p-${k}" aria-selected="${!i}" tabindex="${i ? -1 : 0}" data-tab="${k}">${n}${c !== '' ? `<small>${c}</small>` : ''}</button>`).join('')}<i class="pp-ind" aria-hidden="true"></i></div>
    ${tabs.map(([k, , , html], i) => `<section class="pp-panel" role="tabpanel" id="p-${k}" aria-labelledby="t-${k}" ${i ? 'hidden' : ''}>${html}</section>`).join('')}` : ''}
  </article>`;
}
function tabsOn() {
  const bar = document.querySelector('.pp-tabs'); if (!bar) return;
  const ind = bar.querySelector('.pp-ind');
  const move = (b) => { ind.style.width = b.offsetWidth + 'px'; ind.style.transform = `translateX(${b.offsetLeft}px)`; };
  const pick = (b) => { for (const x of bar.querySelectorAll('[role=tab]')) { const on = x === b; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById('p-' + x.dataset.tab).hidden = !on; } move(b); };
  bar.addEventListener('click', (e) => { const b = e.target.closest('[role=tab]'); if (b) pick(b); });
  bar.addEventListener('keydown', (e) => { const t = [...bar.querySelectorAll('[role=tab]')], i = t.indexOf(document.activeElement); if (i < 0 || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return; const n = t[(i + (e.key === 'ArrowRight' ? 1 : t.length - 1)) % t.length]; n.focus(); pick(n); });
  requestAnimationFrame(() => move(bar.querySelector('[aria-selected=true]')));
}
const box = document.getElementById('pp');
const u = (new URLSearchParams(location.search).get('u') || '').toLowerCase();
const fail = (h, t) => { box.innerHTML = `<div class="pp-empty"><h1>${h}</h1><p>${t}</p></div>`; const f = document.getElementById('pp-foot'); f.querySelector('#pp-copy').hidden = true; f.hidden = false; };
if (!/^[a-z0-9_]{3,20}$/.test(u)) fail(T.nf, T.nfT);
else fetch(API + '/v1/p/' + encodeURIComponent(u), { credentials: 'omit', referrerPolicy: 'no-referrer' })
  .then(async (r) => { if (r.status === 404) return fail(T.nf, T.nfT); if (!r.ok) throw 0; const p = await r.json();
    document.title = (p.name || p.handle) + ' · Plumi'; box.innerHTML = view(p); tabsOn(); document.getElementById('pp-foot').hidden = false; })
  .catch(() => fail(T.nf, T.off));

document.getElementById('pp-copy')?.addEventListener('click', (e) => { const b = e.currentTarget, u = new URLSearchParams(location.search).get('u') || ''; navigator.clipboard.writeText(API + '/u/' + encodeURIComponent(u)).then(() => { b.querySelector('span').textContent = T.copied; }); });
