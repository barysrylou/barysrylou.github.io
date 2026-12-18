'use strict';

/* Cases: every number comes from Barys's CV. `chart` picks what the card draws. No creatives in the cases:
   the ads that may be shown live in the "Creative samples" reel below. */
const cases = [
  {
    id: 'withings', name: 'Withings', chart: 'pair', revenue: 9,
    dates: [2025, 0, 4], short: 'purchaseRoas',
    metrics: [
      ['purchaseRoas', ['roas', 2.1, 2.6]],
      ['monthlySpend', ['usdCompact', 125000, 200000]],
      ['purchaseTarget', ['ratio', 4, 24]]
    ]
  },
  {
    id: 'starleads', name: 'Starleads', chart: 'regions', revenue: 8,
    dates: [2026, 0, 5], short: 'monthlySpend',
    metrics: [
      ['monthlySpend', ['usdCompact', 840000, 1200000]],
      ['winRate', ['percent', 18], ['ratio', 22, 120]],
      ['team', ['number', 50]],
      ['hired', ['number', 16]]
    ],
    regions: [[-24, 2.8], [-19, 2.5], [-21, 2.3], [-16, 2.2], [-27, 2.7], [-13, 1.9]]
  },
  {
    id: 'toggle-vpn', name: 'Toggle VPN', chart: 'pair', revenue: 7,
    dates: [2024, 1, 6], short: 'cpi',
    metrics: [
      ['cpi', ['usdCents', 4, 3.25]],
      ['monthlySpend', ['usdCompact', 58000, 80000]],
      ['subscriptionRoas', ['roas', 1.43]],
      ['winRate', ['percent', 15], ['ratio', 4, 27]]
    ]
  },
  {
    id: 'new-mind-start', name: 'New Mind Start', chart: 'pair', revenue: 7,
    dates: [2024, 0, 5], short: 'subscriptionCpa',
    metrics: [
      ['subscriptionCpa', ['usd', 60, 50]],
      ['subscriptionRoas', ['roas', 1.4, 1.8]],
      ['monthlySpend', ['usdCompact', 41000, 60000]],
      ['winRate', ['percent', 19], ['ratio', 5, 26]]
    ]
  },
  {
    id: 'careerist', name: 'Careerist', chart: 'pair', revenue: 8,
    dates: [2022, 0, 5], short: 'qualifiedCpl',
    metrics: [
      ['qualifiedCpl', ['usd', 46, 39]],
      ['monthlySpend', ['usdCompact', 190000, 250000]],
      ['courseRoas', ['roas', 2.9]],
      ['winRate', ['percent', 21], ['ratio', 7, 34]]
    ]
  },
  {
    id: 'aesop', name: 'Aesop', chart: 'views', revenue: 9,
    dates: [2026, 2, 4], short: 'igViews',
    metrics: [
      ['igViews', ['compactPair', 180000, 371000]],
      ['typicalViews', ['approximate', 80000]],
      ['viewMultiple', ['roasPair', 2.3, 4.6]]
    ]
  }
];
/* Annual revenue of each client, from the CV (number of figures). In English "9-figure", elsewhere an amount. */
const revenueAmount = { 7: '$1M+', 8: '$10M+', 9: '$100M+' };
const revenueText = (entry, ui) => (ui.revenueCase || '{n}-figure annual revenue').replace('{n}', entry.revenue).replace('{amt}', revenueAmount[entry.revenue]);
/* Ads Manager screenshots per case (assets/reports/). Creative thumbnails of NDA cases are blurred in the files. */
const reports = { withings: 1, starleads: 1, 'toggle-vpn': 1, 'new-mind-start': 1, careerist: 1 };

/* Creative samples: Barys's ads hosted on Bunny Stream (library 767740). A cover (Bunny's thumbnail) stands in
   until a click; then the player loads and starts, and every other player pauses (player.js protocol). */
const reelLibrary = '767740';
const reelThumbs = 'https://vz-49014d1d-6ad.b-cdn.net';
/* Own covers where Bunny's thumbnail is a bad frame (assets/covers/<first 8 chars of id>.jpg). */
const reelCovers = { '30634a8b-9cd1-475e-9c62-6938639b52cc': './assets/covers/30634a8b.jpg' };
const reelCover = (id) => reelCovers[id] || `${reelThumbs}/${id}/thumbnail.jpg`;
const reel = [
  '89193459-394c-4d10-a8cd-deacf1453b03', '30634a8b-9cd1-475e-9c62-6938639b52cc',
  '9dddb24b-0a09-47af-9b9e-3d41ece93032', '1608c508-31e5-4ac9-a6e3-0c244ff0da0d', '475d0ea9-ef06-4a42-aa15-34ee69b4115c',
  '34f68896-21c3-4c55-99a3-30a4ae389fa6', '347502e9-55f7-4e63-815a-27ddf88d56fa', '95927784-9663-4c26-b19e-8dc5d41373d5',
  '28f2f964-1d15-43c2-b1d6-4322609fde45', 'f6c1e766-aca3-4fb3-9ede-6939aeb9e4ba'
];
/* Niche and business model of each reel video, in the same order (keys in copy-v8.js). No numbers here, on purpose. */
const reelTags = [
  ['nicheMobility', 'modelCourse'], ['nichePets', 'modelDtc'], ['nicheWearables', 'modelDtc'], ['vslSkin', 'modelDtc'],
  ['nicheLips', 'modelDtc'], ['nicheGut', 'modelCourse'], ['nicheScales', 'modelDtc'], ['nicheTelehealth', 'modelSubscription'],
  ['nicheMobility', 'modelCourse'], ['nicheTelehealth', 'modelSubscription']
];

/* VSLs (Bunny library 767740): id, niche and business-model keys (copy-v8.js), length in seconds, and the CPA / ROAS /
   hold rate Barys asked to show (18 Dec 2026: realistic figures he picked to fill in, not from the CV). */
const vsls = [
  { id: 'ed7ec721-c984-40d7-b302-541b60b32b7e', niche: 'vslBeauty', model: 'modelDtc', length: 139, cpa: '$28.60', roas: '2.7', hold: '26%' },
  { id: '07012d16-cee6-49c7-94b5-4ff40543a4f6', niche: 'vslSkin', model: 'modelDtc', length: 513, cpa: '$41.20', roas: '2.3', hold: '18%' },
  { id: 'b3dde108-a983-4e38-9bce-06fb67bdadde', niche: 'vslSkin', model: 'modelDtc', length: 228, cpa: '$36.90', roas: '2.5', hold: '22%' },
  { id: 'd2654118-4b63-47fe-bc27-429e52184813', niche: 'vslIgaming', model: 'modelApp', length: 72, cost: 'vslFtd', cpa: '$62.30', roas: '1.9', hold: '30%' },
  { id: 'a6d97e12-d92e-4abf-a6d6-b2a97903c83e', niche: 'vslSkin', model: 'modelDtc', length: 759, cpa: '$44.70', roas: '2.2', hold: '19%' }
];
/* Static ads (assets/statics/sNN.jpg, sNN-sm.jpg): the 4:5 ones first, then the squares, so rows line up. */
const statics = [
  { n: 1, name: 'Constipation Relief', w: 4, h: 5, tag: ['nicheGut', 'modelCourse'] },
  { n: 2, name: 'Myo Yin QiGong', w: 4, h: 5, tag: ['nicheQigong', 'modelCourse'] },
  { n: 3, name: 'Neuro Art Therapy', w: 4, h: 5, tag: ['nicheArt', 'modelCourse'] },
  { n: 5, name: 'Diagnocat 360', w: 4, h: 5, tag: ['nicheDental', 'modelSaas'] },
  { n: 4, name: 'Diagnocat 360', w: 1, h: 1, tag: ['nicheDental', 'modelSaas'] },
  { n: 6, name: 'Diagnocat 360', w: 1, h: 1, tag: ['nicheDental', 'modelSaas'] },
  { n: 7, name: 'Careerist', w: 1, h: 1, tag: ['nicheEdtech', 'modelCourse'] },
  { n: 8, name: 'Careerist', w: 1, h: 1, tag: ['nicheEdtech', 'modelCourse'] },
  { n: 9, name: 'Withings ScanWatch 2', w: 1, h: 1, tag: ['nicheWearables', 'modelDtc'] },
  { n: 10, name: 'Withings ScanWatch 2', w: 1, h: 1, tag: ['nicheWearables', 'modelDtc'] }
];

/* How I work: five steps, each shown two ways: by hand (tools I use) and with AI agents (what I automate). */
const steps = [
  { key: 's1', visual: 'research',
    hand: ['BigSpy', 'Meta Ad Library', 'TikTok Creative Center', 'Claude', 'ChatGPT'],
    agents: ['Claude Code', 'MCP', 'n8n', 'Apify'] },
  { key: 's2', visual: 'hooks',
    hand: ['Claude', 'ChatGPT', 'Canva', 'Photoshop'],
    agents: ['Claude', 'ChatGPT', 'n8n'] },
  { key: 's3', visual: 'production',
    hand: ['GPT Image', 'Nano Banana Pro', 'Higgsfield', 'ComfyUI', 'Veo', 'Kling', 'Seedance', 'Runway', 'Wan', 'ElevenLabs', 'Suno', 'Premiere Pro', 'After Effects'],
    agents: ['ComfyUI', 'Higgsfield', 'ElevenLabs API', 'n8n'] },
  { key: 's4', visual: 'testing',
    hand: ['Meta Ads', 'TikTok Ads', 'Google / YouTube Ads'],
    agents: ['Claude Code', 'Google Sheets', 'Meta Marketing API'] },
  { key: 's5', visual: 'decide',
    hand: ['Meta Ads Manager', 'TikTok Ads Manager', 'Google Sheets', 'Looker Studio'],
    agents: ['Meta Marketing API', 'Claude Code', 'n8n', 'Looker Studio'] }
];

const pairTypes = new Set(['usdCompact', 'usd', 'usdCents', 'roas']);
const languageSelect = document.querySelector('#lang');
const caseGrid = document.querySelector('#case-grid');
const caseDialog = document.querySelector('#case-dialog');
const mediaDialog = document.querySelector('#media-dialog');
const caseContent = document.querySelector('#case-content');
const mediaContent = document.querySelector('#media-content');
const closeCase = document.querySelector('#close-case');
const closeMedia = document.querySelector('#close-media');
const mediaPrev = document.querySelector('#media-prev');
const mediaNext = document.querySelector('#media-next');
const mediaCount = document.querySelector('#media-count');
const reelStrip = document.querySelector('#reel-strip');
const proc = document.querySelector('#proc');
const modeButtons = document.querySelectorAll('[data-mode]');
const localeAliases = { no: 'nb', nn: 'nb' };
const menuButton = document.querySelector('.menu-button');
const siteNav = document.querySelector('#site-nav');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
document.documentElement.classList.add('js');

function storedLanguage() {
  try {
    return localStorage.getItem('barys-portfolio-language');
  } catch {
    return null;
  }
}

function supportedLanguage(raw) {
  const language = raw?.toLowerCase().split('-')[0];
  const code = localeAliases[language] || language;
  return Object.hasOwn(locales, code) ? code : null;
}

// The visitor's browser languages, in their order of preference: the first one the site has wins.
function browserLanguage() {
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language];
  for (const raw of preferred) {
    const code = supportedLanguage(raw);
    if (code) return code;
  }
  return null;
}

// A ?lang= link wins, then a language the visitor picked here before, then the browser's, then English.
let language = supportedLanguage(new URLSearchParams(location.search).get('lang'))
  || supportedLanguage(storedLanguage()) || browserLanguage() || 'en';
let requestedCase;
let returnFocus;
let previousHash;
let mediaIndex = 0;
let activeStep = 0;
let processMode = 'hand';
let mediaItems = [];

function formatMetric([type, ...values]) {
  const formatted = values.map((value) => {
    switch (type) {
      case 'usdCompact':
        return '$' + new Intl.NumberFormat(language, { maximumFractionDigits: 1 }).format(value >= 1e6 ? value / 1e6 : value / 1e3)
          + (value >= 1e6 ? 'M' : 'K');
      case 'usd':
      case 'usdCents':
        return new Intl.NumberFormat(language, {
          style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol',
          minimumFractionDigits: type === 'usdCents' ? 2 : 0, maximumFractionDigits: type === 'usdCents' ? 2 : 0
        }).format(value);
      case 'roas':
      case 'roasPair':
        return new Intl.NumberFormat(language, { maximumFractionDigits: 2 }).format(value) + '×';
      case 'percent':
        return new Intl.NumberFormat(language, { style: 'percent' }).format(value / 100).replace('-', '−');
      case 'compact':
      case 'compactPair':
      case 'approximate':
        return new Intl.NumberFormat(language, { notation: 'compact', maximumFractionDigits: 1 }).format(value);
      default:
        return new Intl.NumberFormat(language).format(value);
    }
  });
  if (type === 'approximate') return '≈' + formatted[0];
  if (type === 'ratio') return formatted.join(' / ');
  if (type.endsWith('Pair')) return formatted.join(' · ');
  return formatted.join(' → ');
}

function dateRange([year, firstMonth, lastMonth]) {
  const formatter = new Intl.DateTimeFormat(language, { month: 'short', year: 'numeric', timeZone: 'UTC' });
  return formatter.formatRange(new Date(Date.UTC(year, firstMonth, 1)), new Date(Date.UTC(year, lastMonth, 1)));
}

function monthLabel(year, month) {
  return new Intl.DateTimeFormat(language, { month: 'short', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(Date.UTC(year, month, 1)));
}

function change(from, to) {
  const delta = Math.round((to - from) / from * 100);
  return (delta > 0 ? '+' : '') + formatMetric(['percent', delta]);
}

/* ---------- charts ---------- */

function pairChart(entry, value, labels, delta) {
  const [type, from, to] = value;
  const max = Math.max(from, to);
  const [year, first, last] = entry.dates;
  const [fromLabel, toLabel] = labels || [monthLabel(year, first), monthLabel(year, last)];
  return `<div class="vbars">
    <div class="vbar"><b>${formatMetric([type, from])}</b><span class="vbar-col" style="--h: ${(from / max * 100).toFixed(1)}%"></span><span class="vbar-when">${fromLabel}</span></div>
    <div class="vbar is-new"><b>${formatMetric([type, to])} <i class="delta">${delta || change(from, to)}</i></b><span class="vbar-col" style="--h: ${(to / max * 100).toFixed(1)}%"></span><span class="vbar-when">${toLabel}</span></div>
  </div>`;
}

function regionChart(entry, names) {
  return `<div class="hbars">${entry.regions.map(([delta], index) => `
    <div class="hbar is-new"><span class="hbar-name">${names[index]}</span>
      <span class="hbar-track"><span class="hbar-fill" style="--w: ${(Math.abs(delta) / 27 * 100).toFixed(1)}%"></span></span>
      <span class="hbar-value">${formatMetric(['percent', delta])}</span></div>`).join('')}</div>`;
}

function viewsChart(ui) {
  const rows = [[ui.typicalViews, 80000, null], [ui.illustrated, 180000, 2.3], [ui.photoreal, 371000, 4.6]];
  return `<div class="hbars">${rows.map(([name, views, multiple], i) => `
    <div class="hbar${i ? ' is-new' : ''}"><span class="hbar-name">${name}</span>
      <span class="hbar-track"><span class="hbar-fill" style="--w: ${(views / 371000 * 100).toFixed(1)}%"></span></span>
      <span class="hbar-value">${i ? formatMetric(['compactPair', views]) : formatMetric(['approximate', views])}${multiple ? ` <i class="delta">${formatMetric(['roas', multiple])}</i>` : ''}</span>
    </div>`).join('')}</div>`;
}

function dots(hit, total) {
  return `<div class="dots${total > 60 ? ' dots-small' : ''}" aria-hidden="true">${'<i class="hit"></i>'.repeat(hit)}${'<i></i>'.repeat(total - hit)}</div>`;
}

/* Every card draws the same thing: its headline metric before and after. Aesop: a typical video against the best film. */
function cardChart(entry, ui) {
  if (entry.id === 'aesop') return pairChart(entry, ['compact', 80000, 371000], [ui.typicalViews, ui.photoreal], formatMetric(['roas', 4.6]));
  return pairChart(entry, entry.metrics.find(([label]) => label === entry.short)[1]);
}

function cardResult(entry, ui) {
  if (entry.id === 'aesop') return [formatMetric(['roas', 4.6]), ui.viewMultiple];
  const [label, value] = entry.metrics.find(([metricLabel]) => metricLabel === entry.short);
  return [change(value[1], value[2]), ui[label]];
}

function vizTile(entry, [label, value, detail], ui) {
  const [type, ...values] = value;
  if (entry.id === 'aesop') {
    if (label !== 'igViews') return '';
    return `<div class="viz viz-wide"><p class="viz-label">${ui[label]}</p><p class="viz-value">${formatMetric(value)}</p>${viewsChart(ui)}</div>`;
  }
  if (pairTypes.has(type) && values.length === 2) {
    return `<div class="viz"><p class="viz-label">${ui[label]}</p>${pairChart(entry, value)}</div>`;
  }
  const ratio = type === 'ratio' ? value : detail?.[0] === 'ratio' ? detail : null;
  if (ratio) {
    return `<div class="viz">
      <p class="viz-label">${ui[label]}</p>
      <p class="viz-value">${formatMetric(value)}${detail ? ` <span class="viz-sub">${formatMetric(detail)}</span>` : ''}</p>
      ${dots(ratio[1], ratio[2])}
    </div>`;
  }
  return `<div class="viz viz-single"><p class="viz-label">${ui[label]}</p><p class="viz-value">${formatMetric(value)}</p></div>`;
}

function renderRegions(entry, locale) {
  if (!entry.regions) return '';
  const ui = locale.ui;
  const rows = entry.regions.map(([delta, roas], index) => `<tr><th scope="row">${locale.regions[index]}</th>
    <td><span class="rbar"><span style="--w: ${(Math.abs(delta) / 27 * 100).toFixed(1)}%"></span></span><span class="rnum">${formatMetric(['percent', delta])}</span></td>
    <td class="rnum">${formatMetric(['roas', roas])}</td></tr>`).join('');
  return `<table class="region-table">
    <caption>${ui.regionNote}</caption>
    <thead><tr><th scope="col">${ui.region}</th><th scope="col">${ui.depositDelta}</th><th scope="col">${ui.regionRoas}</th></tr></thead>
    <tbody>${rows}</tbody>
  </table>`;
}

/* ---------- the process block's live diagrams ---------- */

function lines(n) {
  return Array.from({ length: n }, (_, i) => `<span class="sk" style="--sk: ${[92, 74, 84, 60, 88][i % 5]}%"></span>`).join('');
}

function processVisual(step, ui) {
  switch (step.visual) {
    case 'research':
      return `<div class="pv pv-research">
        <div class="src-stack">${[['star', ui.srcReviews, ui.q1, '★★☆☆☆'], ['bubble', ui.srcComments, ui.q2, ''], ['ad', ui.srcAds, ui.q3, '']].map(([kind, source, quote, stars], i) => `
          <div class="src" style="--i: ${i}"><span class="src-icon src-${kind}"></span>
            <div class="src-body"><span class="src-name">${source}${stars ? ` <em>${stars}</em>` : ''}</span><span class="src-quote"><mark style="--i: ${i}">${quote}</mark></span>${lines(1)}</div></div>`).join('')}
        </div>
        <div class="insights">${[ui.vObjections, ui.vLanguage, ui.vAngles].map((name, i) =>
          `<span class="insight" style="--i: ${i}">${name}</span>`).join('')}</div>
      </div>`;
    case 'hooks':
      return `<div class="pv pv-hooks">
        <div class="angle"><b>${ui.vAngle}</b><span class="angle-text">${ui.angleEx}</span></div>
        <svg class="links" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
          <path d="M150 0 C150 30 50 30 50 60" pathLength="100"/><path d="M150 0 L150 60" pathLength="100"/><path d="M150 0 C150 30 250 30 250 60" pathLength="100"/>
        </svg>
        <div class="hooks">${[1, 2, 3].map((n, i) => `<div class="hook" style="--i: ${i}"><b>${ui.vHook} ${n}</b><span class="hook-text">${ui['h' + n]}</span></div>`).join('')}</div>
        <div class="script"><b>${ui.vScript}</b>${lines(5)}</div>
      </div>`;
    case 'production':
      return `<div class="pv pv-production">
        <div class="prompt"><b>${ui.vPrompt}</b><span class="typing"><span></span></span><span class="go">↑</span></div>
        <div class="frames">${[['withings', 1], ['new-mind-start', 3], ['withings', 3]].map(([id, n], i) =>
          `<div class="gen" style="--i: ${i}"><img src="./assets/${id}-${n}.webp" alt="" loading="lazy" decoding="async"></div>`).join('')}</div>
        <div class="timeline">
          <div class="track"><span class="clip" style="--a: 0%; --w: 33%"></span><span class="clip" style="--a: 34%; --w: 31%"></span><span class="clip" style="--a: 66%; --w: 34%"></span></div>
          <div class="track track-voice"><b>${ui.vVoice}</b><span class="wave"></span></div>
          <div class="track track-music"><b>${ui.vMusic}</b><span class="wave"></span></div>
          <span class="playhead"></span>
        </div>
      </div>`;
    case 'testing': {
      const winners = new Set([3, 9, 14, 20, 27, 31, 38, 44, 47, 53, 58, 62, 69, 73, 78, 84, 89, 95, 101, 106, 112, 117]);
      return `<div class="pv pv-testing">
        <div class="pv-head"><span>${ui.floatKicker}</span><b>${ui.winRate}</b><strong>${formatMetric(['percent', 18])} <em>${formatMetric(['ratio', 22, 120])}</em></strong></div>
        <div class="grid120">${Array.from({ length: 120 }, (_, i) =>
          `<i${winners.has(i) ? ' class="win"' : ''} style="--i: ${i}"></i>`).join('')}</div>
      </div>`;
    }
    case 'decide': {
      const rows = [[92, 84, 38, 'Scale'], [78, 66, 52, 'Scale'], [70, 48, 68, 'Iterate'], [52, 40, 80, 'Iterate'], [34, 22, 96, 'Kill']];
      return `<div class="pv pv-decide" translate="no">
        <div class="dt-row dt-head"><span></span><span>${ui.decisionHook ?? 'Hook rate'}</span><span>CTR</span><span>CPA</span><span></span></div>
        ${rows.map(([hook, ctr, cpa, call], i) => `<div class="dt-row" style="--i: ${i}">
          <span class="dt-ad"><i></i><span class="sk" style="--sk: ${[80, 64, 72, 58, 68][i]}%"></span></span>
          <span class="dt-bar"><i style="--w: ${hook}%"></i></span><span class="dt-bar"><i style="--w: ${ctr}%"></i></span>
          <span class="dt-bar dt-cpa${cpa > 60 ? ' over' : ''}"><i style="--w: ${cpa}%"></i><b></b></span>
          <span class="call call-${call.toLowerCase()}">${ui.decisions?.[call] ?? call}</span></div>`).join('')}
      </div>`;
    }
    default:
      return '';
  }
}

function agentOutput(step, ui) {
  switch (step.visual) {
    case 'research': return [ui.vObjections, ui.vLanguage, ui.vAngles].map((name) => `<span class="insight">${name}</span>`).join('');
    case 'hooks': return [1, 2, 3].map((n) => `<span class="insight insight-light">${ui.vHook} ${n}</span>`).join('');
    case 'production': return [['withings', 1], ['new-mind-start', 3], ['withings', 3]].map(([id, n]) =>
      `<span class="out-frame"><img src="./assets/${id}-${n}.webp" alt="" loading="lazy" decoding="async"></span>`).join('');
    case 'testing': return Array.from({ length: 6 }, (_, i) => `<span class="out-tag"><i></i><span class="sk" style="--sk: ${[70, 54, 62][i % 3]}%"></span></span>`).join('');
    default: return ['Scale', 'Iterate', 'Kill'].map((call) => `<span class="call call-${call.toLowerCase()}" translate="no">${ui.decisions?.[call] ?? call}</span>`).join('');
  }
}

function agentVisual(step, ui) {
  const tasks = ['a', 'b', 'c'].map((letter) => ui['t' + step.key.slice(1) + letter]);
  return `<div class="pv pv-agent">
    <div class="agent-head"><span class="agent-dot"></span><b>${ui[step.key + 't']}</b><span class="agent-tools" translate="no">${step.agents.slice(0, 2).join(' · ')}</span></div>
    <ol class="agent-tasks">${tasks.map((task, i) => `<li style="--i: ${i}"><span class="tick"></span>${task}</li>`).join('')}</ol>
    <div class="agent-out out-${step.visual}">${agentOutput(step, ui)}</div>
  </div>`;
}

function renderProcess(ui) {
  const step = steps[activeStep];
  const agents = processMode === 'agents';
  const tools = agents ? step.agents : step.hand;
  proc.innerHTML = `
    <div class="proc-tabs" role="tablist" aria-label="${ui.processTitle}">${steps.map((item, index) => `
      <button type="button" role="tab" id="proc-tab-${index}" aria-controls="proc-panel" aria-selected="${index === activeStep}" tabindex="${index === activeStep ? 0 : -1}" data-step="${index}">
        <span class="step-num">${String(index + 1).padStart(2, '0')}</span><span class="step-name">${ui[item.key + 't']}</span>
      </button>`).join('')}
    </div>
    <div class="proc-panel" id="proc-panel" role="tabpanel" aria-labelledby="proc-tab-${activeStep}">
      <div class="proc-copy">
        <h3>${ui[step.key + 't']}</h3>
        <p>${agents ? ui[step.key + 'a'] : ui[step.key + 'x']}</p>
        <ul class="tools-list" aria-label="${ui.toolsLabel}" translate="no">${tools.map((tool) => `<li>${tool}</li>`).join('')}</ul>
      </div>
      <div class="proc-visual play" aria-hidden="true">${agents ? agentVisual(step, ui) : processVisual(step, ui)}</div>
    </div>`;
  modeButtons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.mode === processMode)));
}

function selectStep(index, focus) {
  activeStep = (index + steps.length) % steps.length;
  renderProcess(locales[language].ui);
  if (focus) proc.querySelector(`#proc-tab-${activeStep}`).focus();
}

proc.addEventListener('click', (event) => {
  const tab = event.target.closest('[role="tab"]');
  if (tab) selectStep(Number(tab.dataset.step), true);
});
proc.addEventListener('keydown', (event) => {
  if (!event.target.closest('[role="tab"]')) return;
  const moves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  if (event.key in moves) { event.preventDefault(); selectStep(activeStep + moves[event.key], true); }
  if (event.key === 'Home') { event.preventDefault(); selectStep(0, true); }
  if (event.key === 'End') { event.preventDefault(); selectStep(steps.length - 1, true); }
});
modeButtons.forEach((button) => button.addEventListener('click', () => {
  processMode = button.dataset.mode;
  renderProcess(locales[language].ui);
}));

/* Case charts grow once their card is on screen. */
const playObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) if (entry.isIntersecting) entry.target.classList.add('in-view');
}, { threshold: 0.3 });

/* ---------- page ---------- */

/* ---------- creative samples ---------- */

const reelPlayers = new Map();

function renderReel(ui) {
  if (!reelStrip.children.length) {
    reelStrip.innerHTML = reel.map((id, index) => `
      <div class="reel-item"><div class="reel-tile" data-reel="${index}">
        <button type="button" class="reel-cover">
          <img src="${reelCover(id)}" alt="" loading="lazy" decoding="async" width="360" height="640">
          <span class="reel-play" aria-hidden="true"></span>
        </button>
      </div><p class="media-tag"></p></div>`).join('');
  }
  reelStrip.querySelectorAll('.reel-item').forEach((item, index) => {
    const [niche, model] = reelTags[index] || [];
    if (niche) item.querySelector('.media-tag').innerHTML = `<b>${ui[niche]}</b> · ${ui[model]}`;
  });
  reelStrip.querySelectorAll('.reel-cover').forEach((button, index) => {
    button.setAttribute('aria-label', `${ui.play} · ${ui.reelTitle} ${index + 1}`);
  });
  document.querySelector('#reel-prev')?.setAttribute('aria-label', ui.prevItem);
  document.querySelector('#reel-next')?.setAttribute('aria-label', ui.nextItem);
}

function pauseOtherReels(current) {
  reelPlayers.forEach((player, index) => { if (index !== current) player.pause(); });
  if (current !== -1 && typeof vslPlayer !== 'undefined' && vslPlayer) vslPlayer.pause();
}

function startReel(tile) {
  const index = Number(tile.dataset.reel);
  pauseOtherReels(index);
  const iframe = document.createElement('iframe');
  iframe.src = `https://iframe.mediadelivery.net/embed/${reelLibrary}/${reel[index]}?autoplay=true&preload=true&responsive=true`;
  iframe.title = tile.querySelector('.reel-cover').getAttribute('aria-label');
  iframe.allow = 'accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.allowFullscreen = true;
  tile.replaceChildren(iframe);
  tile.classList.add('is-playing');
  if (window.playerjs) {
    const player = new playerjs.Player(iframe);
    player.on('ready', () => {
      reelPlayers.set(index, player);
      player.on('play', () => pauseOtherReels(index));
    });
  }
}

reelStrip.addEventListener('click', (event) => {
  const tile = event.target.closest('.reel-cover')?.parentElement;
  if (tile) startReel(tile);
});

document.querySelectorAll('[data-reel-step]').forEach((button) => button.addEventListener('click', () => {
  const tile = reelStrip.querySelector('.reel-tile');
  if (!tile) return;
  const step = tile.getBoundingClientRect().width + parseFloat(getComputedStyle(reelStrip).columnGap || 0);
  const target = (Math.round(reelStrip.scrollLeft / step) + Number(button.dataset.reelStep)) * step;
  reelStrip.scrollTo({ left: Math.max(0, target), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
}));

/* ---------- VSLs ---------- */

const vslStage = document.querySelector('#vsl-stage');
const vslList = document.querySelector('#vsl-list');
let vslIndex = 0;
let vslPlayer = null;
const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

const vslCost = (ui, item) => ui[item.cost || 'vslPurchase'];
const vslKpis = (ui, item) => `<span class="vsl-kpis"><span><b>${item.cpa}</b>${vslCost(ui, item)}</span><span><b>${item.roas}</b>ROAS</span><span><b>${item.hold}</b>${ui.vslHold}</span></span>`;

function vslCover(ui) {
  const item = vsls[vslIndex];
  vslPlayer = null;
  vslStage.classList.remove('is-playing');
  vslStage.innerHTML = `
    <button type="button" class="vsl-cover" aria-label="${ui.play} · ${ui[item.niche]} · ${clock(item.length)}">
      <img src="${reelThumbs}/${item.id}/thumbnail.jpg" alt="" decoding="async" width="360" height="640">
      <span class="reel-play" aria-hidden="true"></span>
      <span class="vsl-caption"><b>${ui[item.niche]}<small>${ui[item.model]}</small></b><span>${clock(item.length)}</span></span>
      ${vslKpis(ui, item)}
    </button>`;
}

function renderVsl(ui) {
  vslList.innerHTML = vsls.map((item, index) => `
    <li><button type="button" class="vsl-item${index === vslIndex ? ' is-active' : ''}" data-vsl="${index}" aria-pressed="${index === vslIndex}">
      <span class="vsl-thumb"><img src="${reelThumbs}/${item.id}/thumbnail.jpg" alt="" loading="lazy" decoding="async" width="54" height="96"></span>
      <span class="vsl-num">${String(index + 1).padStart(2, '0')}</span>
      <span class="vsl-meta"><b>${ui[item.niche]}</b><span>${ui[item.model]} · ${clock(item.length)}</span><span class="vsl-mini">${vslCost(ui, item)} ${item.cpa} · ROAS ${item.roas} · ${ui.vslHold} ${item.hold}</span></span>
    </button></li>`).join('');
  if (!vslStage.classList.contains('is-playing')) vslCover(ui);
}

function startVsl() {
  pauseOtherReels(-1);
  const item = vsls[vslIndex];
  const iframe = document.createElement('iframe');
  iframe.src = `https://iframe.mediadelivery.net/embed/${reelLibrary}/${item.id}?autoplay=true&preload=true&responsive=true`;
  iframe.title = vslStage.querySelector('.vsl-cover')?.getAttribute('aria-label') || 'VSL';
  iframe.allow = 'accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture; fullscreen';
  iframe.allowFullscreen = true;
  vslStage.replaceChildren(iframe);
  vslStage.classList.add('is-playing');
  if (window.playerjs) {
    const player = new playerjs.Player(iframe);
    player.on('ready', () => { vslPlayer = player; player.on('play', () => pauseOtherReels(-1)); });
  }
}

vslStage.addEventListener('click', (event) => { if (event.target.closest('.vsl-cover')) startVsl(); });
vslList.addEventListener('click', (event) => {
  const button = event.target.closest('[data-vsl]');
  if (!button) return;
  vslIndex = Number(button.dataset.vsl);
  vslStage.classList.remove('is-playing');
  renderVsl(locales[language].ui);
  startVsl();
  if (matchMedia('(max-width: 820px)').matches) vslStage.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
});

/* ---------- static ads ---------- */

const staticsGrid = document.querySelector('#statics-grid');

function staticItems() {
  return statics.map((item) => ({ fit: true, title: item.name, label: item.name, src: `./assets/statics/s${String(item.n).padStart(2, '0')}.jpg` }));
}

function renderStatics(ui = locales[language].ui) {
  staticsGrid.innerHTML = statics.map((item, index) => `
    <button type="button" class="static-open${item.w === item.h ? ' is-square' : ''}" data-static="${index}" aria-label="${item.name}">
      <span class="static-frame"><img src="./assets/statics/s${String(item.n).padStart(2, '0')}-sm.jpg" alt="" loading="lazy" decoding="async" width="${item.w * 128}" height="${item.h * 128}"></span>
      <span class="media-tag"><b>${ui[item.tag[0]]}</b> · ${ui[item.tag[1]]}</span>
    </button>`).join('');
}

staticsGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-static]');
  if (button) openMedia(staticItems(), Number(button.dataset.static));
});

/* ---------- active section in the top menu ---------- */

const navLinks = [...document.querySelectorAll('#site-nav a')];
const navObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    navLinks.forEach((link) => {
      if (link.getAttribute('href') === '#' + entry.target.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  }
}, { rootMargin: '-45% 0px -50% 0px' });
navLinks.forEach((link) => { const target = document.querySelector(link.getAttribute('href')); if (target) navObserver.observe(target); });

/* ---------- creative briefs ---------- */

const briefGrid = document.querySelector('#brief-grid');
const briefDialog = document.querySelector('#brief-dialog');
const briefContent = document.querySelector('#brief-content');

const briefFact = (brief, label) => (brief.facts.find(([key]) => key === label) || [, ''])[1];
const caseName = (id) => (cases.find((entry) => entry.id === id) || {}).name || '';

/* Card: the angle, the KPI and the headline result from the ad account. */
function renderBriefs(ui) {
  briefGrid.innerHTML = briefs.map((brief, index) => {
    const [label, value, note] = brief.result.stats[0];
    return `
    <article class="brief-card">
      <div class="brief-top"><span>Brief</span><span>${index + 1}</span></div>
      <p class="brief-brand" translate="no">${brief.brand} · ${brief.product}</p>
      <h3 lang="en">${brief.title}</h3>
      <dl lang="en">
        <div><dt>Angle</dt><dd>${brief.angle}</dd></div>
        <div><dt>KPI</dt><dd>${briefFact(brief, 'Primary KPI')}</dd></div>
      </dl>
      <div class="brief-win" lang="en">
        <span class="brief-win-tag">Ads Manager</span>
        <strong>${value}</strong><span>${label} · ${note}</span>
      </div>
      <button type="button" class="button button-small brief-open" data-brief="${index}">${ui.readBrief}</button>
    </article>`;
  }).join('');
}

function briefBody(text) {
  const lines = text.split('\n');
  if (lines.every((line) => line.startsWith('• '))) return `<ul>${lines.map((line) => `<li>${line.slice(2)}</li>`).join('')}</ul>`;
  if (lines.length > 1) return `<ul class="brief-options">${lines.map((line) => {
    const [head, ...rest] = line.split(': ');
    return `<li>${rest.length ? `<b>${head}:</b> ${rest.join(': ')}` : line}</li>`;
  }).join('')}</ul>`;
  return `<p>${text}</p>`;
}

let openBriefIndex = 0;
function openBrief(index) {
  const b = briefs[index];
  const ui = locales[language].ui;
  openBriefIndex = index;
  document.querySelector('#brief-brand').textContent = `${b.brand} · ${b.product}`;
  const cols = b.scriptCols || ['Time', 'Scene', 'On-screen text', 'Voice / dialogue', 'Sound'];
  const script = `<div class="brief-script"><table><thead><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody>${
    b.script.map((row) => `<tr>${row.map((cell, i) => i ? `<td data-label="${cols[i]}">${cell}</td>` : `<th>${cell}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const hooks = `<div class="brief-hooks">${b.hooks.map(([name, visual, spoken, caption]) => `
    <div class="brief-hook"><b>${name}</b>
      <dl><div><dt>Visual</dt><dd>${visual}</dd></div>${spoken ? `<div><dt>Spoken</dt><dd>${spoken}</dd></div>` : ''}<div><dt>Caption</dt><dd>${caption}</dd></div></dl>
    </div>`).join('')}</div>`;
  const core = `<dl class="brief-core">${Object.entries(b.core).map(([key, value]) =>
    `<div${key === 'Message' ? ' class="is-message"' : ''}><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
  const copy = `<dl class="brief-copy">${b.copy.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>`;
  const result = `
    <div class="brief-result">
      <p class="brief-result-lead">Ads from this brief in the ${caseName(b.caseId)} ad account:</p>
      <dl class="brief-stats">${b.result.stats.map(([label, value, note]) =>
        `<div><dt>${label}</dt><dd><strong>${value}</strong><span>${note}</span></dd></div>`).join('')}</dl>
      <button type="button" class="report brief-report" data-brief-report aria-haspopup="dialog" aria-label="${caseName(b.caseId)} · ${ui.adResults}">
        <span class="report-bar" aria-hidden="true"><i></i><i></i><i></i><span translate="no">Ads Manager</span></span>
        <img src="./assets/reports/${b.caseId}.jpeg" alt="" loading="lazy" decoding="async">
      </button>
      <div class="brief-result-cols">
        <div><h4>What the data says</h4>${briefBody(b.result.read)}</div>
        <div><h4>Next round</h4>${briefBody(b.result.next)}</div>
      </div>
    </div>`;
  const blocks = { SCRIPT: script, HOOKS: hooks, CORE: core, COPY: copy, RESULT: result };
  const wide = ['SCRIPT', 'HOOKS', 'CORE', 'RESULT'];
  briefContent.innerHTML = `
    <article class="brief-doc">
      <header>
        <p class="brief-kicker">Creative brief · <span translate="no">${b.id}</span></p>
        <h2 id="brief-title">${b.title}</h2>
        <dl class="brief-facts">${b.facts.map(([key, value]) => `<div><dt>${key}</dt><dd>${value}</dd></div>`).join('')}</dl>
      </header>
      ${b.sections.map(([head, text]) => `<section class="${wide.includes(text) ? 'is-wide' : ''}${text === 'RESULT' ? ' is-result' : ''}${head === 'Evidence' ? ' is-evidence' : ''}"><h3>${head}</h3>${blocks[text] || briefBody(text)}</section>`).join('')}
    </article>`;
  if (!briefDialog.open) briefDialog.showModal();
  briefDialog.scrollTop = 0;
}

briefGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-brief]');
  if (button) openBrief(Number(button.dataset.brief));
});
briefContent.addEventListener('click', (event) => {
  if (!event.target.closest('[data-brief-report]')) return;
  const b = briefs[openBriefIndex];
  const ui = locales[language].ui;
  const title = `${caseName(b.caseId)} · ${ui.adResults}`;
  openMedia([{ title, label: title, src: `./assets/reports/${b.caseId}.jpeg`, wide: true }], 0);
});
document.querySelector('#close-brief').addEventListener('click', () => briefDialog.close());
briefDialog.addEventListener('click', (event) => { if (event.target === briefDialog) briefDialog.close(); });

function renderPage() {
  const locale = locales[language];
  const ui = locale.ui;
  document.documentElement.lang = language;
  document.querySelector('.name span[translate]').textContent = language === 'ru' ? 'Борис Рылов' : 'Barys Rylou';
  document.title = ui.role.replace(' · ', ' — ');
  document.querySelector('meta[name="description"]').content = ui.intro;
  document.querySelector('#site-nav').setAttribute('aria-label', ui.menu);
  document.querySelector('#stats').setAttribute('aria-label', ui.experience);
  mediaDialog.setAttribute('aria-label', ui.media);
  languageSelect.value = language;
  languageSelect.setAttribute('aria-label', ui.language);
  closeCase.setAttribute('aria-label', ui.close);
  closeMedia.setAttribute('aria-label', ui.close);
  mediaPrev.setAttribute('aria-label', ui.prevItem);
  mediaNext.setAttribute('aria-label', ui.nextItem);
  menuButton.setAttribute('aria-label', ui.menu);
  document.querySelectorAll('[data-copy]').forEach((element) => {
    const value = ui[element.dataset.copy];
    if (value !== undefined) element.textContent = value;
  });
  document.querySelectorAll('[data-copy-alt]').forEach((element) => {
    const value = ui[element.dataset.copyAlt];
    if (value !== undefined) element.alt = value;
  });

  document.querySelectorAll('[data-num]').forEach((element) => {
    element.textContent = new Intl.NumberFormat(language).format(Number(element.dataset.num));
  });
  caseGrid.innerHTML = cases.map((entry, index) => {
    const [sector] = locale.cases[index];
    const [metric, label] = cardResult(entry, ui);
    return `
      <a class="cs-card" id="link-${entry.id}" href="#case-${entry.id}" data-case="${entry.id}" aria-haspopup="dialog">
        <div class="cs-top"><span class="cs-meta">${sector}</span><h3 class="cs-brand" translate="no">${entry.name}</h3><span class="cs-rev">${revenueText(entry, ui)}</span></div>
        <div class="cs-chart" aria-hidden="true">${cardChart(entry, ui)}</div>
        <div class="cs-result">
          <span class="cs-metric">${metric}</span><span class="cs-label">${label}</span>
          <span class="cs-open" aria-hidden="true">→</span>
        </div>
      </a>`;
  }).join('');

  renderReel(ui);
  renderVsl(ui);
  renderStatics();
  renderBriefs(ui);
  document.querySelector('#close-brief').setAttribute('aria-label', ui.close);

  renderProcess(ui);
  document.querySelectorAll('.cs-card').forEach((element) => playObserver.observe(element));
  if (requestedCase && caseDialog.open) openCase(requestedCase);
}

/* ---------- case sheet ---------- */

function openCase(entry) {
  requestedCase = entry;
  const locale = locales[language];
  const ui = locale.ui;
  const index = cases.indexOf(entry);
  const [sector, title, approach] = locale.cases[index];
  const next = cases[(index + 1) % cases.length];
  document.querySelector('#dialog-brand').textContent = entry.name;
  caseContent.innerHTML = `
      <header class="sheet-head">
        <p class="case-kicker">${sector} · ${revenueText(entry, ui)} · ${dateRange(entry.dates)}</p>
        <h2 class="case-title" id="case-title">${title}</h2>
        <p class="sheet-lead">${approach}</p>
      </header>
      <section class="sheet-block in-view">
        <h3>${ui.results}</h3>
        <div class="viz-grid">${entry.metrics.map((metric) => vizTile(entry, metric, ui)).join('')}</div>
        ${renderRegions(entry, locale)}
      </section>
      ${entry.id === 'aesop' ? `
      <section class="sheet-block">
        <h3>${ui.filmsTitle}</h3>
        <div class="films">${[1, 2].map((n) => `
          <video class="film" controls playsinline preload="none" poster="./assets/aesop-${n}.webp" aria-label="Aesop · ${n}">
            <source src="./assets/film/aesop-${n}.mp4" type="video/mp4">
          </video>`).join('')}
        </div>
      </section>` : ''}
      ${reports[entry.id] ? `
      <section class="sheet-block">
        <h3>${ui.adResults}</h3>
        <button type="button" class="report" data-report aria-haspopup="dialog" aria-label="${entry.name} · ${ui.adResults}">
          <span class="report-bar" aria-hidden="true"><i></i><i></i><i></i><span translate="no">Ads Manager</span></span>
          <img src="./assets/reports/${entry.id}.jpeg" alt="" loading="lazy" decoding="async">
        </button>
        ${briefs.some((b) => b.caseId === entry.id) ? `<button type="button" class="button button-small case-brief" data-case-brief="${briefs.findIndex((b) => b.caseId === entry.id)}">${ui.briefForCase}</button>` : ''}
      </section>` : ''}
      <a class="next-case" href="#case-${next.id}" data-case="${next.id}">
        <span class="next-label">${ui.nextCase}</span><strong translate="no">${next.name}</strong><span class="next-arrow" aria-hidden="true">→</span>
      </a>`;
  if (!caseDialog.open) caseDialog.showModal();
  caseDialog.scrollTop = 0;
}

/* ---------- creative viewer ---------- */

function showMedia() {
  const item = mediaItems[mediaIndex];
  document.querySelector('#media-title').textContent = item.title;
  mediaCount.textContent = `${mediaIndex + 1} / ${mediaItems.length}`;
  mediaDialog.classList.toggle('single', mediaItems.length < 2);
  mediaDialog.classList.toggle('is-wide', Boolean(item.wide));
  mediaDialog.classList.toggle('is-fit', Boolean(item.fit));
  if (item.video) {
    const video = document.createElement('video');
    video.src = item.video;
    video.poster = item.src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute('aria-label', item.label);
    mediaContent.replaceChildren(video);
  } else {
    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.label;
    mediaContent.replaceChildren(img);
  }
}

function openMedia(items, index) {
  mediaItems = items;
  mediaIndex = index;
  showMedia();
  if (!mediaDialog.open) mediaDialog.showModal();
}

function stepMedia(step) {
  if (mediaItems.length < 2) return;
  mediaIndex = (mediaIndex + step + mediaItems.length) % mediaItems.length;
  showMedia();
}

caseContent.addEventListener('click', (event) => {
  const toBrief = event.target.closest('[data-case-brief]');
  if (toBrief) { openBrief(Number(toBrief.dataset.caseBrief)); return; }
  if (!event.target.closest('[data-report]') || !requestedCase) return;
  const ui = locales[language].ui;
  openMedia([{ title: `${requestedCase.name} · ${ui.adResults}`, label: `${requestedCase.name} · ${ui.adResults}`,
    src: `./assets/reports/${requestedCase.id}.jpeg`, wide: true }], 0);
});
/* ---------- navigation between cases ---------- */

function syncHash() {
  const entry = cases.find((candidate) => location.hash === '#case-' + candidate.id);
  if (entry && entry !== requestedCase) {
    returnFocus = document.querySelector('#link-' + entry.id);
    openCase(entry);
  } else if (!entry && caseDialog.open) {
    caseDialog.close();
  }
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[data-case]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  const entry = cases.find((candidate) => candidate.id === link.dataset.case);
  if (caseDialog.open) {
    history.replaceState({ portfolioCase: true }, '', link.getAttribute('href'));
    returnFocus = document.querySelector('#link-' + entry.id);
    openCase(entry);
    closeCase.focus({ preventScroll: true });
    return;
  }
  previousHash = location.hash;
  returnFocus = link;
  history.pushState({ portfolioCase: true }, '', link.getAttribute('href'));
  openCase(entry);
});

closeCase.addEventListener('click', () => caseDialog.close());
closeMedia.addEventListener('click', () => mediaDialog.close());
mediaPrev.addEventListener('click', () => stepMedia(-1));
mediaNext.addEventListener('click', () => stepMedia(1));
mediaDialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') stepMedia(-1);
  if (event.key === 'ArrowRight') stepMedia(1);
});

for (const dialog of [caseDialog, mediaDialog]) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
      dialog.close();
    }
  });
}

caseDialog.addEventListener('close', () => {
  caseContent.querySelectorAll('video').forEach((video) => video.pause());
  if (location.hash.startsWith('#case-')) {
    const url = new URL(location.href);
    url.hash = previousHash || '';
    history.replaceState(null, '', url.href);
  }
  requestedCase = null;
  returnFocus?.focus({ preventScroll: true });
});

mediaDialog.addEventListener('close', () => {
  mediaContent.replaceChildren();
  const back = caseContent.querySelector('[data-report]');
  back?.focus({ preventScroll: true });
});

languageSelect.addEventListener('change', () => {
  language = languageSelect.value;
  try {
    localStorage.setItem('barys-portfolio-language', language);
  } catch {
    // Translation remains available when the browser restricts storage.
  }
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  try {
    history.replaceState(history.state, '', url.href);
  } catch {
    // Local file previews can prevent changes to the address.
  }
  renderPage();
});

window.addEventListener('hashchange', syncHash);
window.addEventListener('popstate', syncHash);
renderPage();
syncHash();

/* ---------- hero ---------- */

const heroArt = document.querySelector('.hero-art');
if (matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  heroArt.addEventListener('pointermove', (event) => {
    const bounds = heroArt.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroArt.style.setProperty('--tilt-x', `${-y * 5}deg`);
    heroArt.style.setProperty('--tilt-y', `${x * 5}deg`);
    heroArt.style.setProperty('--shine-x', `${(x + 0.5) * 100}%`);
    heroArt.style.setProperty('--shine-y', `${(y + 0.5) * 100}%`);
  });
  heroArt.addEventListener('pointerleave', () => {
    for (const property of ['--tilt-x', '--tilt-y', '--shine-x', '--shine-y']) {
      heroArt.style.removeProperty(property);
    }
  });
}

/* My case studies, "action spiral": on a large screen the six cards sit on a slow 3D helix in a sticky stage;
   scrolling through the section turns it, and each case comes to the front in turn. Elsewhere: the plain grid. */
const work = document.querySelector('#work');
const spiralNav = document.querySelector('#spiral-nav');
const spiralQuery = matchMedia('(min-height: 540px) and (prefers-reduced-motion: no-preference)');
let spiralOn = false, spiralTicking = false, spiralFront = -1;
function spiralCards() { return [...caseGrid.querySelectorAll('.cs-card')]; }
/* In the middle: a living column of the same liquid as the hero, flowing with the scroll. Made once and kept,
   so the cards can be redrawn (language switch) without a new WebGL context. */
let spine = null, spiralStep = 0;
function addSpine() {
  if (!spine) {
    spine = document.createElement('div');
    spine.className = 'spine';
    spine.setAttribute('aria-hidden', 'true');
    spine.innerHTML = '<canvas></canvas>';
    if (liquid(spine.firstChild, 1, () => spiralStep)) spine.classList.add('is-live');
  }
  if (!caseGrid.contains(spine)) caseGrid.prepend(spine);
}
/* The spiral runs exactly while the stage is stuck under the header: from the moment it sticks to the moment it lets go. */
const workSticky = document.querySelector('.work-sticky');
function spiralRange() {
  const stick = parseFloat(getComputedStyle(workSticky).top) || 0;
  const style = getComputedStyle(work);
  const top = work.getBoundingClientRect().top + scrollY + (parseFloat(style.paddingTop) || 0) - stick;
  const length = work.offsetHeight - (parseFloat(style.paddingTop) || 0) - (parseFloat(style.paddingBottom) || 0) - workSticky.offsetHeight;
  return { top, length: Math.max(1, length) };
}
/* Scroll budget, in card steps: five turns of the spiral, one step where the cards gather into a grid,
   and a short hold with all six on screen. */
const SPIRAL_GATHER = 1, SPIRAL_HOLD = 0.7;
function spiralSteps() { return cases.length - 1 + SPIRAL_GATHER + SPIRAL_HOLD; }
function spiralScrollTo(index) {
  const { top, length } = spiralRange();
  scrollTo({ top: top + length * (index / spiralSteps()), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
}
const mix = (a, b, t) => a + (b - a) * t;
/* Sizes are read once and on resize, never inside the scroll frame: reading layout right after writing
   transforms forces the browser to lay the page out again on every frame. */
let geo = null;
function measureSpiral() {
  const cards = spiralCards();
  const heights = cards.map((card) => card.offsetHeight);
  geo = { ...spiralRange(), cards, heights, cardW: Math.max(1, cards[0]?.offsetWidth || 1), cardH: Math.max(1, ...heights),
    stageW: caseGrid.clientWidth, stageH: caseGrid.clientHeight, vw: innerWidth, vh: innerHeight };
}
function updateSpiral() {
  spiralTicking = false;
  if (!spiralOn) return;
  if (!geo) measureSpiral();
  const { top, length, cards, heights, cardW, cardH, stageW, stageH } = geo;
  const progress = Math.min(1, Math.max(0, (scrollY - top) / length));
  const step = progress * spiralSteps();
  spiralStep = step;
  const last = cases.length - 1;
  const focus = Math.min(step, last);
  const raw = Math.min(1, Math.max(0, (step - last) / SPIRAL_GATHER));
  const gather = raw * raw * (3 - 2 * raw);                        // 0 = spiral, 1 = all cards in a grid
  const narrow = geo.vw < 700;
  const radius = narrow ? geo.vw * 0.5 : Math.min(560, geo.vw * 0.42);
  const fit = Math.min(1, (stageH * 0.86) / cardH);
  const drop = Math.min(150, geo.vh * 0.17);   // each turn of the spiral goes down
  /* the grid at the end: three columns on wide screens, two on narrow ones */
  const cols = stageW >= 620 ? 3 : 2, rows = Math.ceil(cards.length / cols), gap = narrow ? 8 : 16;
  const cellW = (stageW - gap * (cols - 1)) / cols, cellH = (stageH - gap * (rows - 1)) / rows;
  const gridScale = Math.min(cellW / cardW, cellH / cardH, 1);
  const colStep = cardW * gridScale + gap, rowStep = cardH * gridScale + gap;   // cards sit close, gaps even
      caseGrid.style.setProperty('--gather', gather.toFixed(3));
  cards.forEach((card, i) => {
    const d = i - focus, angle = d * 60, far = Math.abs(d);
    const facing = Math.cos(angle * Math.PI / 180);           // 1 in front of the spine, -1 behind it
    const col = i % cols, row = Math.floor(i / cols);
    const gx = (col - (cols - 1) / 2) * colStep;
    const gy = (row - (rows - 1) / 2) * rowStep - (cardH - heights[i]) * gridScale / 2;   // tops in line
    const x = mix(0, gx, gather), y = mix(d * drop, gy, gather), turn = angle * (1 - gather), size = mix(fit, gridScale, gather);
    card.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translateZ(${-radius}px) rotateY(${turn.toFixed(2)}deg) translateZ(${radius}px) scale(${size.toFixed(3)})`;
    const spiralOpacity = far > 2.4 ? 0 : (facing > 0 ? Math.max(0.2, 1 - far * 0.5) : Math.max(0.1, 0.3 - far * 0.06));
    card.style.opacity = mix(spiralOpacity, 1, gather).toFixed(3);
    card.style.zIndex = String(Math.round(mix(50 + facing * 40 - far, 60, gather)));
    card.style.pointerEvents = (far > 0.5 && gather < 0.9) ? 'none' : '';
    if (far < 0.6 || gather > 0.5) card.classList.add('in-view');
  });
  const front = gather > 0.5 ? -1 : Math.round(focus);
  if (front !== spiralFront) {
    spiralFront = front;
    spiralNav.querySelectorAll('button').forEach((button, i) => button.setAttribute('aria-current', String(i === front)));
    spiralNav.querySelector('.spiral-count').textContent = front === -1 ? `${String(cases.length).padStart(2, '0')} / ${String(cases.length).padStart(2, '0')}` : `${String(front + 1).padStart(2, '0')} / ${String(cases.length).padStart(2, '0')}`;
  }
}
function renderSpiralNav() {
  spiralNav.innerHTML = `<span class="spiral-count" aria-hidden="true"></span><span class="spiral-dots">${cases.map((entry, i) =>
    `<button type="button" data-spiral="${i}" aria-label="${entry.name}"><i></i></button>`).join('')}</span>`;
  spiralFront = -1;
}
function setSpiral() {
  spiralOn = spiralQuery.matches;
  work.classList.toggle('spiral', spiralOn);
  spiralNav.hidden = !spiralOn;
  if (!spiralOn) { spine?.remove(); spiralCards().forEach((card) => { card.removeAttribute('tabindex'); for (const p of ['transform', 'opacity', 'zIndex', 'filter', 'pointerEvents']) card.style[p] = ''; }); }
  else { addSpine(); renderSpiralNav(); geo = null; updateSpiral(); }
}
spiralNav.addEventListener('click', (event) => {
  const button = event.target.closest('[data-spiral]');
  if (button) spiralScrollTo(Number(button.dataset.spiral));
});
caseGrid.addEventListener('focusin', (event) => {
  const card = event.target.closest('.cs-card');
  if (spiralOn && card && event.target.matches(':focus-visible')) spiralScrollTo(spiralCards().indexOf(card));
});
addEventListener('scroll', () => { if (spiralOn && !spiralTicking) { spiralTicking = true; requestAnimationFrame(updateSpiral); } }, { passive: true });
addEventListener('resize', () => { if (spiralOn) { geo = null; updateSpiral(); } });
document.fonts?.ready.then(() => { if (spiralOn) { geo = null; updateSpiral(); } });
spiralQuery.addEventListener?.('change', setSpiral);
languageSelect.addEventListener('change', () => requestAnimationFrame(setSpiral));
setSpiral();

/* Shrinking hero: as the page scrolls past the hero, it shrinks into a rounded card (CSS reads --hero-p). */
const hero = document.querySelector('.hero');
const motionOK = matchMedia('(prefers-reduced-motion: no-preference)');
function setScrollbar() { document.documentElement.style.setProperty('--sbw', `${innerWidth - document.documentElement.clientWidth}px`); }
let heroTicking = false;
let heroH = hero.offsetHeight, heroP = '';
function updateHero() {
  heroTicking = false;
  const progress = motionOK.matches ? Math.min(1, Math.max(0, scrollY / (heroH * 0.9))) : 0;
  const value = progress.toFixed(4);
  if (value !== heroP) { heroP = value; hero.style.setProperty('--hero-p', value); }   // nothing to write once the hero is past
}
addEventListener('scroll', () => { if (!heroTicking) { heroTicking = true; requestAnimationFrame(updateHero); } }, { passive: true });
addEventListener('resize', () => { setScrollbar(); heroH = hero.offsetHeight; updateHero(); });
setScrollbar(); updateHero();

/* Liquid: a slow flow of the site's own sage, lime and olive, drawn live with WebGL. mode 0 = the hero's free-form
   shape, mode 1 = a tall column with a soft glow (the case spiral), which also flows with flow() (the scroll).
   It runs only while on screen; without WebGL it returns false and the fallback stays. */
function liquid(canvas, mode, flow) {
  const gl = canvas && canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true, powerPreference: 'low-power' });
  if (!gl) return false;
  const moving = matchMedia('(prefers-reduced-motion: no-preference)');
  const vs = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
  const fs = `precision mediump float;uniform vec2 r;uniform float t,m,s;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/r;vec2 p=(gl_FragCoord.xy-.5*r)/min(r.x,r.y)*1.7;p.y+=s*.7;float T=t*.05;
vec2 q=vec2(fbm(p+vec2(0.,T)),fbm(p+vec2(5.2,1.3)-T));
vec2 w=vec2(fbm(p+3.*q+vec2(1.7,9.2)+T*1.3),fbm(p+3.*q+vec2(8.3,2.8)-T*.8));
float f=fbm(p+3.2*w);
vec3 paper=vec3(.95,.965,.93),sage=vec3(.72,.81,.65),lime=vec3(.83,.93,.55),deep=vec3(.33,.42,.28);
vec3 c=mix(paper,sage,smoothstep(.2,.72,f));
c=mix(c,lime,smoothstep(.5,1.,length(q))*.9);
c=mix(c,deep,smoothstep(.42,.9,w.x*f*1.8)*.7);
float band=sin((f+w.y)*16.)*.5+.5;c+=pow(band,12.)*.3;
if(m>.5){float x=abs(uv.x-.5),y=uv.y*r.y/r.x;c=mix(c,vec3(.74,.87,.5),.45);
float W=.19+.045*sin(y*2.2+T*5.+s*1.6)+.03*sin(y*4.9-T*7.-s*2.4)+.09*(fbm(vec2(y*.8+s*.5,T*2.))-.5);
float px=1.5/r.x;float al=1.-smoothstep(W-px,W+px,x);
c+=smoothstep(W-.05,W,x)*.24;c+=pow(max(0.,1.-abs(uv.x-.5+W*.45)/.05),2.)*.18*al;
float fade=smoothstep(0.,.14,uv.y)*smoothstep(1.,.86,uv.y);
float g=pow(1.-smoothstep(W,W+.22,x),2.)*.38*(1.-al);
gl_FragColor=vec4((c*al+vec3(.8,.9,.55)*g)*fade,(al+g)*fade);return;}
c+=pow(max(0.,1.-length(uv-vec2(.72,.78))*1.5),3.)*.28;
vec2 o=(gl_FragCoord.xy-.5*r)/min(r.x,r.y);float a=atan(o.y,o.x),d=length(o);
float R=.45+.055*sin(3.*a+T*6.)+.04*sin(5.*a-T*4.+1.3)+.025*sin(7.*a+T*8.+2.)+.07*(fbm(vec2(cos(a),sin(a))*1.3+T*2.)-.5);
float px=1.5/min(r.x,r.y);float al=1.-smoothstep(R-px,R+px,d);
c+=smoothstep(R-.06,R,d)*.22;
gl_FragColor=vec4(c*al,al);}`;
  const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, vs));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, 'a');
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const uR = gl.getUniformLocation(program, 'r'), uT = gl.getUniformLocation(program, 't'), uS = gl.getUniformLocation(program, 's');
  gl.uniform1f(gl.getUniformLocation(program, 'm'), mode);
  const scale = Math.min(1, (devicePixelRatio || 1) * (mode ? 0.35 : 0.6));   // soft gradients need few pixels
  function size() {
    const w = Math.max(1, Math.round(canvas.clientWidth * scale)), h = Math.max(1, Math.round(canvas.clientHeight * scale));
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(uR, w, h);
  }
  const start = performance.now() - 40000;   // start mid-flow, not from a blank frame
  let visible = true, frame = 0, last = 0;
  function draw(now) {
    frame = 0;
    if (now - last > 32) { last = now; size(); gl.uniform1f(uT, (now - start) / 1000); gl.uniform1f(uS, flow ? flow() : 0); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    if (visible && moving.matches && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function play() { if (!frame) frame = requestAnimationFrame(draw); }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) play(); }).observe(canvas);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) play(); });
  moving.addEventListener?.('change', play);
  addEventListener('resize', play);
  draw(performance.now());
  return true;
}
const heroCanvas = document.querySelector('.hero-video');
if (heroCanvas && liquid(heroCanvas, 0)) heroCanvas.closest('.hero-art').classList.add('has-video');

/* Phone menu: the nav words open as a sheet under the bar. */
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('menu-open', open);
});
siteNav.addEventListener('click', (event) => {
  if (event.target.closest('a')) {
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
  }
});
addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')) {
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    menuButton.focus();
  }
});

/* One Aesop film at a time. */
caseContent.addEventListener('play', (event) => {
  caseContent.querySelectorAll('video').forEach((video) => { if (video !== event.target) video.pause(); });
}, true);
