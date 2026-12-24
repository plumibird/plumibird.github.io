import { faceHtml, FACES } from './faces.js?v=2';
import { medalSvg, insSvg } from './badges.js?v=2';
const API = "https://plumi-api.glvs.workers.dev";
const ACH = {"scan1":["Primeiro olhar","Fez a primeira varredura.","bronze"],"scan10":["Olho de águia","Fez 10 varreduras.","prata"],"week2":["Semana em dia","Varreu o PC 2 semanas seguidas.","bronze"],"week4":["Cuidador","Varreu o PC 4 semanas seguidas.","prata"],"week12":["Guardião do PC","Varreu o PC 12 semanas seguidas.","ouro"],"clean":["PC nos trinques","Terminou uma varredura sem nada pendente.","prata"],"fix1":["Primeiro ajuste","Ligou o primeiro ajuste.","bronze"],"fix10":["Mão na massa","Ligou 10 ajustes.","prata"],"undo1":["Tudo tem volta","Desfez um ajuste. Sem medo!","bronze"],"gb1":["Faxina","Liberou 1 GB de espaço.","bronze"],"gb10":["Faxina pesada","Liberou 10 GB de espaço.","prata"],"gb50":["Disco zerado","Liberou 50 GB de espaço.","ouro"],"test1":["Cientista","Rodou um teste de desempenho.","bronze"],"test5":["Laboratório","Rodou 5 testes. Medir é melhor que achar!","prata"],"restore":["Rede de segurança","Criou um ponto de restauração.","prata"],"days30":["Amigo de longa data","Usa o Plumi há 30 dias.","prata"],"share":["Espalhou a palavra","Salvou ou copiou a imagem do seu Selo Plumi.","bronze"],"turma":["Da turma","Entrou na comunidade do Plumi no Discord.","bronze"],"play":["Bora jogar","Ligou o Modo Jogo ou um perfil.","bronze"],"ovl":["Painel no jogo","Ligou uma sobreposição.","bronze"],"dns":["Atalho na internet","Trocou o DNS (e sabe que tem volta).","bronze"],"cor":["Do meu jeito","Trocou a cor do Plumi.","bronze"],"owl":["Coruja","Abriu o Plumi de madrugada.","especial"],"secret":["Achou o segredo","Descobriu o código escondido.","especial"]};
const INS = {"founder":["Fundador","Apoiou o Plumi com o Pro durante o beta."],"beta":["Voou no beta","Usou o Plumi antes da versão 1.0."],"sub":["Apoiador","Assina o Plumi Pro. O coração muda de cor com 1, 3, 6 e 12 meses."],"lenda":["Lenda","Pegou todas as conquistas, até as secretas."],"veterano":["Veterano","Usa o Plumi há 1 ano."],"bug":["Caçador de bug","Achou um bug e avisou no Discord."],"ideia":["Ideia que virou função","Deu uma ideia que entrou no Plumi."],"criador":["Criador de conteúdo","Fez vídeo ou post sobre o Plumi."],"equipe":["Equipe Plumi","Faz parte de quem constrói o Plumi."]};
const ACH_XP = { bronze: 10, prata: 25, ouro: 50, especial: 30 };
const LEVELS = [[0, 'Ovo'], [20, 'Filhote'], [60, 'Pena nova'], [120, 'Voador'], [200, 'Gavião'], [300, 'Águia'], [420, 'Lenda']];
const AVA_TINT = [['classico', 'Rosa', ''], ['sol', 'Pôr do sol', 'hue-rotate(28deg) saturate(1.15)'], ['uva', 'Uva', 'hue-rotate(-75deg)'],
  ['menta', 'Menta', 'hue-rotate(135deg) saturate(.9)'], ['ceu', 'Céu', 'hue-rotate(195deg)'], ['ouro', 'Dourado', 'sepia(1) saturate(3.2) hue-rotate(-12deg) brightness(1.05)'], ['noite', 'Noite', 'grayscale(1) contrast(1.25) brightness(.9)']];
const ACCENTS = [['rosa', 'Rosa', '#FF5EBF'], ['laranja', 'Pôr do sol', '#FF7A2E'], ['roxo', 'Roxo', '#8F6BFF'], ['verde', 'Verde', '#22C383'], ['azul', 'Azul', '#3D8BFF']];
const EN = !/^pt/i.test(navigator.language || 'pt');
const T = EN ? { lvl: 'Level', since: 'With Plumi since', ins: 'Badges', ach: 'Achievements', scans: 'scans', weeks: 'weeks in a row', freed: 'freed', applies: 'tweaks', none: 'No badges yet.', nf: 'Profile not found', nfT: 'This profile does not exist or is not public.', off: 'Could not load the profile. Try again in a bit.', cta: 'Want yours? Get Plumi', copy: 'Copy link', copied: 'Link copied', life: 'Lifetime supporter', months: (n) => `Supporter · ${n} month${n === 1 ? '' : 's'}`, sub: 'Supporter' }
  : { lvl: 'Nível', since: 'Com o Plumi desde', ins: 'Insígnias', ach: 'Conquistas', scans: 'varreduras', weeks: 'semanas seguidas', freed: 'liberados', applies: 'ajustes', none: 'Sem insígnias ainda.', nf: 'Perfil não encontrado', nfT: 'Esse perfil não existe ou não está público.', off: 'Não deu pra carregar o perfil. Tente de novo daqui a pouco.', cta: 'Quer o seu? Baixe o Plumi', copy: 'Copiar link', copied: 'Link copiado', life: 'Apoiador vitalício', months: (n) => `Apoiador · ${n} ${n === 1 ? 'mês' : 'meses'}`, sub: 'Apoiador' };
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const word = (v) => (typeof v === 'string' && /^[a-z]{1,16}$/.test(v) ? v : '');
const fmtBytes = (b) => { const u = ['B', 'KB', 'MB', 'GB', 'TB']; let i = 0; b = +b || 0; while (b >= 1024 && i < u.length - 1) { b /= 1024; i++; } return (i ? b.toFixed(b < 10 ? 1 : 0) : b) + ' ' + u[i]; };
const day = (t) => new Date(t * 1000).toLocaleDateString(EN ? 'en-US' : 'pt-BR');
const ORDER = ['equipe', 'founder', 'sub', 'lenda', 'veterano', 'bug', 'ideia', 'criador', 'beta'];
function insLook(id, p) {
  if (id !== 'sub') return { art: id, color: id, name: INS[id]?.[0] || id };
  if (p.life) return { art: 'life', color: 'life', name: T.life };
  const m = +p.subM || 0, k = m >= 12 ? 12 : m >= 6 ? 6 : m >= 3 ? 3 : 1;
  return { art: 'sub', color: 'sub' + k, name: m >= 1 ? T.months(k) : T.sub };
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
  const got = p.got && typeof p.got === 'object' ? p.got : {}, L = level(got);
  const ins = ORDER.filter((id) => p.ins?.[id] && INS[id]);
  const ach = Object.keys(got).filter((id) => ACH[id]).sort((a, b) => got[a] - got[b]);
  const st = p.st || {};
  const stat = (v, t) => `<div class="pp-stat"><b>${esc(v)}</b><span>${t}</span></div>`;
  return `<article class="pp-card" style="--ring:${ring}">
    <div class="pp-banner" aria-hidden="true"></div>
    <div class="pp-top"><span class="pp-ava" style="${tint ? '--tint:' + tint : ''}">${faceHtml(face)}</span>
      <div class="pp-who"><h1>${esc(p.name)}</h1><span>@${esc(p.handle)} · ${T.lvl} ${L.i + 1} · ${esc(LEVELS[L.i][1])}</span></div></div>
    <div class="pp-ins">${ins.length ? ins.map((id) => { const l = insLook(id, p); return `<span class="pp-gem" title="${esc(l.name)}" tabindex="0" aria-label="${esc(l.name)}">${insSvg(l.art, l.color)}</span>`; }).join('') : `<small>${T.none}</small>`}</div>
    <div class="pp-stats">${stat(ach.length, T.ach.toLowerCase())}${stat(st.scans || 0, T.scans)}${stat(st.best || 0, T.weeks)}${stat(fmtBytes(st.freed), T.freed)}</div>
    <p class="pp-since">${T.since} ${day(p.since)}</p>
  </article>
  ${ins.length ? `<h2 class="pp-h">${T.ins}</h2><div class="pp-grid">${ins.map((id) => { const l = insLook(id, p); return `<div class="pp-item ins">${insSvg(l.art, l.color)}<div><b>${esc(l.name)}</b><span>${esc(INS[id][1])}</span><em>${day(p.ins[id])}</em></div></div>`; }).join('')}</div>` : ''}
  ${ach.length ? `<h2 class="pp-h">${T.ach}</h2><div class="pp-grid">${ach.map((id) => `<div class="pp-item">${medalSvg(id, ACH[id][2])}<div><b>${esc(ACH[id][0])}</b><span>${esc(ACH[id][1])}</span></div></div>`).join('')}</div>` : ''}
  <div class="pp-foot"><button class="btn" id="pp-copy" type="button">${T.copy}</button><a class="btn btn-main" href="/baixar">${T.cta}</a></div>`;
}
const box = document.getElementById('pp');
const u = (new URLSearchParams(location.search).get('u') || '').toLowerCase();
const fail = (h, t) => { box.innerHTML = `<div class="pp-empty"><h1>${h}</h1><p>${t}</p><a class="btn btn-main" href="/baixar">${T.cta}</a></div>`; };
if (!/^[a-z0-9_]{3,20}$/.test(u)) fail(T.nf, T.nfT);
else fetch(API + '/v1/p/' + encodeURIComponent(u), { credentials: 'omit', referrerPolicy: 'no-referrer' })
  .then(async (r) => { if (r.status === 404) return fail(T.nf, T.nfT); if (!r.ok) throw 0; const p = await r.json();
    document.title = (p.name || p.handle) + ' · Plumi'; box.innerHTML = view(p);
    document.getElementById('pp-copy')?.addEventListener('click', (e) => navigator.clipboard.writeText(location.href).then(() => { e.target.textContent = T.copied; })); })
  .catch(() => fail(T.nf, T.off));
