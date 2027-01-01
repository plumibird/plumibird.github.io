import { faceHtml, FACES } from './faces.js?v=2';
import { medalSvg, insSvg } from './badges.js?v=3';
const API = "https://plumi-api.glvs.workers.dev";
const ACH = {"scan1":["Primeiro olhar","Fez a primeira varredura.","bronze"],"scan10":["Olho de águia","Fez 10 varreduras.","prata"],"week2":["Semana em dia","Varreu o PC 2 semanas seguidas.","bronze"],"week4":["Cuidador","Varreu o PC 4 semanas seguidas.","prata"],"week12":["Guardião do PC","Varreu o PC 12 semanas seguidas.","ouro"],"clean":["PC nos trinques","Terminou uma varredura sem nada pendente.","prata"],"fix1":["Primeiro ajuste","Ligou o primeiro ajuste.","bronze"],"fix10":["Mão na massa","Ligou 10 ajustes.","prata"],"undo1":["Tudo tem volta","Desfez um ajuste. Sem medo!","bronze"],"gb1":["Faxina","Liberou 1 GB de espaço.","bronze"],"gb10":["Faxina pesada","Liberou 10 GB de espaço.","prata"],"gb50":["Disco zerado","Liberou 50 GB de espaço.","ouro"],"test1":["Cientista","Rodou um teste de desempenho.","bronze"],"test5":["Laboratório","Rodou 5 testes. Medir é melhor que achar!","prata"],"restore":["Rede de segurança","Criou um ponto de restauração.","prata"],"days30":["Amigo de longa data","Usa o Plumi há 30 dias.","prata"],"share":["Espalhou a palavra","Salvou ou copiou a imagem do seu Selo Plumi.","bronze"],"turma":["Da turma","Entrou na comunidade do Plumi no Discord.","bronze"],"play":["Bora jogar","Ligou o Modo Jogo ou um perfil.","bronze"],"ovl":["Painel no jogo","Ligou uma sobreposição.","bronze"],"dns":["Atalho na internet","Trocou o DNS (e sabe que tem volta).","bronze"],"cor":["Do meu jeito","Trocou a cor do Plumi.","bronze"],"owl":["Coruja","Abriu o Plumi de madrugada.","especial"],"secret":["Achou o segredo","Descobriu o código escondido.","especial"]};
const INS = {"founder":["Fundador","Apoiou o Plumi com o Pro durante o beta."],"beta":["Voou no beta","Usou o Plumi antes da versão 1.0."],"sub":["Apoiador","Assina o Plumi Pro."],"lenda":["Lenda","Pegou todas as conquistas, até as secretas."],"veterano":["Veterano","Usa o Plumi há 1 ano."],"bug":["Caçador de bug","Achou um bug e avisou no Discord."],"ideia":["Ideia que virou função","Deu uma ideia que entrou no Plumi."],"criador":["Criador de conteúdo","Fez vídeo ou post sobre o Plumi."],"parceiro":["Parceiro","Indica o Plumi e ajuda ele a crescer."],"equipe":["Equipe Plumi","Faz parte de quem constrói o Plumi."]};
const ACH_XP = { bronze: 10, prata: 25, ouro: 50, especial: 30 };
const LEVELS = [[0, 'Ovo'], [20, 'Filhote'], [60, 'Pena nova'], [120, 'Voador'], [200, 'Gavião'], [300, 'Águia'], [420, 'Lenda']];
const AVA_TINT = [['classico', 'Rosa', ''], ['sol', 'Pôr do sol', 'hue-rotate(28deg) saturate(1.15)'], ['uva', 'Uva', 'hue-rotate(-75deg)'],
  ['menta', 'Menta', 'hue-rotate(135deg) saturate(.9)'], ['ceu', 'Céu', 'hue-rotate(195deg)'], ['ouro', 'Dourado', 'sepia(1) saturate(3.2) hue-rotate(-12deg) brightness(1.05)'], ['noite', 'Noite', 'grayscale(1) contrast(1.25) brightness(.9)']];
const ACCENTS = [['rosa', 'Rosa', '#FF5EBF'], ['laranja', 'Pôr do sol', '#FF7A2E'], ['roxo', 'Roxo', '#8F6BFF'], ['verde', 'Verde', '#22C383'], ['azul', 'Azul', '#3D8BFF']];
document.documentElement.classList.add('js');
const EN = !/^pt/i.test(navigator.language || 'pt');
const T = EN ? { lvl: 'Level', share: 'Share', top: 'Back to top', info: 'Numbers', of: 'of', hint: 'Point at one or tap it to see what it is.', noAch: 'No achievements yet.', since: 'using Plumi since', ins: 'Badges', ach: 'Achievements', scans: 'scans', weeks: 'weeks in a row', freed: 'freed', applies: 'tweaks', none: 'No badges yet.', nf: 'Profile not found', nfT: 'This profile does not exist or is not public.', off: 'Could not load the profile. Try again in a bit.', cta: 'Want yours? Get Plumi', copy: 'Copy link', copied: 'Link copied', life: 'Lifetime supporter', lifeD: 'Has Plumi Pro forever.', months: (n) => `Supporter · ${n} month${n === 1 ? '' : 's'}`, sub: 'Supporter' }
  : { lvl: 'Nível', share: 'Compartilhar', top: 'Voltar ao topo', info: 'Números', of: 'de', hint: 'Passe o mouse ou toque pra ver o que é.', noAch: 'Nenhuma conquista ainda.', since: 'usa o Plumi desde', ins: 'Insígnias', ach: 'Conquistas', scans: 'varreduras', weeks: 'semanas seguidas', freed: 'liberados', applies: 'ajustes', none: 'Sem insígnias ainda.', nf: 'Perfil não encontrado', nfT: 'Esse perfil não existe ou não está público.', off: 'Não deu pra carregar o perfil. Tente de novo daqui a pouco.', cta: 'Quer o seu? Baixe o Plumi', copy: 'Copiar link', copied: 'Link copiado', life: 'Apoiador vitalício', lifeD: 'Tem o Plumi Pro pra sempre.', months: (n) => `Apoiador · ${n} ${n === 1 ? 'mês' : 'meses'}`, sub: 'Apoiador' };
if (EN) { document.documentElement.lang = 'en'; const to = { '/': '/en/', '/baixar': '/en/download', '/privacidade': '/en/privacy', '/termos': '/en/terms' }; for (const a of document.querySelectorAll('a[href^="/"]')) a.href = to[a.getAttribute('href')] || a.href; document.querySelector('.pn .btn').lastChild.textContent = 'Download'; const f = document.getElementById('pp-foot'); const g = f.querySelector('.pp-get'); g.lastChild.textContent = 'Get it free'; g.querySelector('.piu').textContent = 'Tweet! Take me?'; }
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const word = (v) => (typeof v === 'string' && /^[a-z]{1,16}$/.test(v) ? v : '');
const fmtBytes = (b) => { const u = ['B', 'KB', 'MB', 'GB', 'TB']; let i = 0; b = +b || 0; while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; } return (i ? b.toFixed(b < 10 ? 1 : 0) : b) + ' ' + u[i]; };
const day = (t) => new Date(t * 1000).toLocaleDateString(EN ? 'en-US' : 'pt-BR');
const ORDER = ['equipe', 'parceiro', 'founder', 'sub', 'lenda', 'veterano', 'bug', 'ideia', 'criador', 'beta'];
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
  const pick = (cls, items) => `<div class="pp-set"><div class="${cls}">${items.map(([art, n, d]) => `<button type="button" aria-label="${esc(n)}" data-n="${esc(n)}" data-d="${esc(d)}">${art}</button>`).join('')}</div><p class="pp-say" aria-live="polite">${cls === 'pp-ins' ? T.hint : ''}</p></div>`;
  const sec = (n, c, html) => `<section class="pp-sec"><h2>${n}${c ? `<small>${c}</small>` : ''}</h2>${html}</section>`;
  let body = '';
  if (p.ins) {
    const ins = ORDER.filter((id) => p.ins[id] && INS[id]);
    body += sec(T.ins, '', ins.length ? pick('pp-ins', ins.map((id) => { const l = insLook(id, p); return [insSvg(l.art, l.color), l.name, l.desc || INS[id][1]]; })) : `<p class="pp-muted">${T.none}</p>`);
  }
  if (p.got) {
    const got = p.got, ach = Object.keys(got).filter((id) => ACH[id]).sort((a, b) => got[a] - got[b]), total = +p.total || Object.keys(ACH).length;
    body += sec(T.ach, `${ach.length} ${T.of} ${total}`, ach.length ? pick('pp-ach', ach.map((id) => [medalSvg(id, ACH[id][2]), ACH[id][0], ACH[id][1]])) : `<p class="pp-muted">${T.noAch}</p>`);
  }
  if (p.st || p.since) {
    const st = p.st || {}, cell = (t, v) => `<li><b>${esc(v)}</b><span>${t}</span></li>`;
    body += sec(T.info, '', `<ul class="pp-info">${p.st ? cell(T.scans, st.scans || 0) + cell(T.weeks, st.best || 0) + cell(T.freed, fmtBytes(st.freed)) : ''}${p.since ? cell(T.since, day(p.since)) : ''}</ul>`);
  }
  document.getElementById('pn-me').innerHTML = `<span class="pp-ava" style="--ring:${ring}${tint ? ';--tint:' + tint : ''}">${faceHtml(face)}</span><span class="pn-t"><b>${esc(p.name || '@' + p.handle)}</b><small>${T.lvl} ${lv + 1}, ${esc(LEVELS[lv][1])}</small></span>`;
  document.getElementById('pn-me').title = T.top;
  return `<article class="pp-card" style="--ring:${ring}">
    <div class="pp-head"><span class="pp-ava" style="${tint ? '--tint:' + tint : ''}">${faceHtml(face)}</span>
      <div class="pp-who"><h1>${esc(p.name)}</h1><p>@${esc(p.handle)}<i aria-hidden="true">·</i>${T.lvl} ${lv + 1}, ${esc(LEVELS[lv][1])}</p></div>
      <button class="pp-copy" id="pp-share" type="button"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V4M8 7.5 12 3.5l4 4M6 11H5v9h14v-9h-1"/></svg><span aria-live="polite">${T.share}</span></button></div>
    ${body}
  </article>`;
}
function sayOn() {
  for (const set of document.querySelectorAll('.pp-set')) {
    const say = set.querySelector('.pp-say');
    const hint = say.textContent;
    let kept = null;
    const show = (b) => { if (b) { say.innerHTML = `<b>${esc(b.dataset.n)}</b> ${esc(b.dataset.d)}`; } else say.textContent = hint; for (const x of set.querySelectorAll('button')) x.classList.toggle('on', x === b); };
    set.addEventListener('pointerover', (e) => { const b = e.target.closest('button'); if (b && e.pointerType === 'mouse') show(b); });
    set.addEventListener('pointerleave', () => show(kept));
    set.addEventListener('focusin', (e) => { const b = e.target.closest('button'); if (b?.matches(':focus-visible')) show(b); });
    set.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { kept = kept === b ? null : b; show(kept); } });
  }
}
const box = document.getElementById('pp');
const u = (new URLSearchParams(location.search).get('u') || '').toLowerCase();
const fail = (h, t) => { box.innerHTML = `<div class="pp-empty"><h1>${h}</h1><p>${t}</p></div>`; const f = document.getElementById('pp-foot'); f.hidden = false; };
if (!/^[a-z0-9_]{3,20}$/.test(u)) fail(T.nf, T.nfT);
else fetch(API + '/v1/p/' + encodeURIComponent(u), { credentials: 'omit', referrerPolicy: 'no-referrer' })
  .then(async (r) => { if (r.status === 404) return fail(T.nf, T.nfT); if (!r.ok) throw 0; const p = await r.json();
    document.title = (p.name || p.handle) + ' · Plumi'; box.innerHTML = view(p); sayOn(); document.getElementById('pp-share').addEventListener('click', share); document.getElementById('pp-foot').hidden = false; navOn(); })
  .catch(() => fail(T.nf, T.off));
async function share(e) {
  const b = e.currentTarget, link = location.origin + '/p/?u=' + encodeURIComponent(u), say = b.querySelector('span');
  if (navigator.share) { try { await navigator.share({ title: document.title, url: link }); return; } catch (err) { if (err?.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(link); say.textContent = T.copied; setTimeout(() => { say.textContent = T.share; }, 1800); } catch {}
}
function navOn() {
  const nav = document.querySelector('.pn'), ava = box.querySelector('.pp-ava'), me = document.getElementById('pn-me'), logo = nav.querySelector('.pn-logo');
  const past = ava ? ava.getBoundingClientRect().bottom < 84 : scrollY > 8;
  nav.classList.toggle('on', past);
  const swap = past && !!ava;
  nav.classList.toggle('me', swap); me.inert = !swap; logo.inert = swap;
}
document.getElementById('pn-me').addEventListener('click', () => scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
addEventListener('scroll', navOn, { passive: true }); addEventListener('resize', navOn); navOn();
