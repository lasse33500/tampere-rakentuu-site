// Manse Nyt – mansessa.fi/nyt
// Sama Worker ("mansessa") palvelee historiasivuston staattiset tiedostot (assets) ja /nyt-polut.
// Tapahtumista näytetään vain faktat (nimi, aika, paikka, hinta, ikäraja) ja linkki alkuperäiseen sivuun.
import { PAGE, ABOUT_HEAD, PAGE_EN, ABOUT_HEAD_EN } from './page.js';
import { artistKey, mbGenre, wdGenre, descGenre } from './genre.js';

const SPORT_RE = () => /liiga|runkosarja|ottelu|salibandy|floorball|jääkiekko|hockey|\bWFC\b|MM-kilpailut|playoff|pudotuspeli/i;
export const SOURCES = [
  { id: 'tullikamari', name: 'Tullikamari', site: 'https://tullikamari.fi', path: '/ohjelma/',
    link: /^https?:\/\/(?:www\.)?tullikamari\.fi\/tapahtumat\/[^?#]*?(\d{1,2})-(\d{1,2})-(\d{4})(?:-\d+)?\/?$/,
    venue: t => /Pakkahuone/i.test(t) ? 'Pakkahuone' : /Klubi/i.test(t) ? 'Tullikamarin Klubi' : 'Tullikamari',
    addr: 'Tullikamarin aukio 2' },
  { id: 'tavara-asema', name: 'Tavara-asema', site: 'https://tavara-asema.fi', path: '/ohjelma/',
    link: /^https?:\/\/(?:www\.)?tavara-asema\.fi\/ohjelma\/[^?#]*?(\d{1,2})-(\d{1,2})-(\d{4})(?:-\d+)?\/?$/,
    venue: t => /Rataklubi/i.test(t) ? 'Tavara-asema, Rataklubi' : 'Tavara-asema',
    addr: 'Ratapihankatu 33' },
  { id: 'glivelab', name: 'G Livelab', site: 'https://glivelab.fi', path: '/tampere/',
    link: /^https?:\/\/(?:www\.)?glivelab\.fi\/tampere\/events\/[^?#]+-[0-9a-f]{24}\/?$/, dateFrom: 'text',
    venue: () => 'G Livelab', addr: 'Puutarhakatu 1' },
  { id: 'nokia-arena', name: 'Nokia Arena', site: 'https://nokiaarena.fi', path: '/en/events/',
    link: /^https?:\/\/(?:www\.)?lippu\.fi\/event\/[^?#]+/, dateFrom: 'text', group: 'container',
    perLink: SPORT_RE(),
    venue: () => 'Nokia Arena', addr: 'Kansikatu 3' },
  { id: 'tammelan-stadion', name: 'Tammelan stadion', site: 'https://www.tammelanstadion.fi', path: '/stadionin-tapahtumat/', dateFrom: 'text',
    link: /^https?:\/\/(?:www\.)?tammelanstadion\.fi\/tapahtumat\/[^/?#]+\/?$/,
    venue: () => 'Tammelan stadion', addr: null },
  { id: 'telakka', name: 'Telakka', site: 'https://www.telakka.eu', path: '/ohjelma/', mode: 'text',
    dateLine: /^(?:ma|ti|ke|to|pe|la|su)\.?\s+(\d{1,2})\.(\d{1,2})\.?$/i,
    venue: () => 'Telakka', addr: 'Tullikamarin aukio 3' },
  { id: 'bar-k', name: 'Bar K', site: 'https://www.bar-k.fi', path: '/tapahtumat', mode: 'squarespace', pub: true,
    venue: () => 'Bar K', addr: 'Kauppakatu 11' },
  { id: 'kujakolli', name: 'Pub Kujakolli', site: 'https://kujakolli.fi', path: '/', mode: 'text', pub: true,
    after: /tulevia keikkoja/i,
    dateLine: /^(\d{1,2})\.(\d{1,2})\.?\s+(?<t>[^\d\s].{1,100})$/,
    start: '22:00', free: true, // sivulla: showtime 22, vapaa pääsy
    venue: () => 'Pub Kujakolli', addr: 'Tahmelan viertotie 2' },
  { id: 'pub-simon', name: 'Pub Simon', site: 'https://www.pubsimon.fi', path: '/tapahtumat', mode: 'squarespace', pub: true,
    venue: () => 'Pub Simon', addr: 'Hämeenkatu 26' },
  { id: 'maanalainen', name: 'Maanalainen', site: 'https://maanalainen.net', path: '/tapahtumat/', mode: 'text',
    dateLine: /^(\d{1,2})\.(\d{1,2})\.\s*(?<t>[^\d\s].{1,160})$/,
    venue: () => 'Maanalainen', addr: 'Itsenäisyydenkatu 2' },
  { id: 'tampere-talo', name: 'Tampere-talo', site: 'https://www.tampere-talo.fi', path: '/wp-json/events/v1/feed', mode: 'ttfeed',
    venue: () => 'Tampere-talo', addr: 'Yliopistonkatu 55' },
  { id: 'komediateatteri', name: 'Tampereen Komediateatteri', site: 'https://www.komediateatteri.fi', path: '/24/ohjelmisto', mode: 'komedia',
    addr: 'Lapintie 3a' },
  { id: 'tampereen-teatteri', name: 'Tampereen Teatteri', site: 'https://tampereenteatteri.fi', path: '/wp-admin/admin-ajax.php', mode: 'tt', pages: 4,
    addr: null },
  { id: 'ttt-klubi', name: 'TTT-klubi', site: 'https://ttt-teatteri.fi', path: '/wp-admin/admin-ajax.php', mode: 'ttt', pages: 5,
    addr: 'Hallituskatu 19' },
  { id: 'vastavirta', name: 'Vastavirta-klubi', site: 'https://vastavirta.net', path: '/', mode: 'vv', addr: 'Pispalan valtatie 39' },
  { id: 'paappa', name: 'Paapan Kapakka', site: 'https://paappa.fi', path: '/ohjelma/', mode: 'text', pub: true,
    after: /tulevat esiintyjät/i,
    dateLine: /^(?:ma|ti|ke|to|pe|la|su)\.?\s+(\d{1,2})\.(\d{1,2})\.?\s+(?<t>[^\d\s].{1,120})$/i,
    venue: () => 'Paapan Kapakka', addr: 'Koskikatu 9' },
  { id: 'tanssiteatteri-md', name: 'Tanssiteatteri MD', site: 'https://tanssiteatterimd.fi', path: '/naytokset/', mode: 'md', addr: 'Hämeenkatu 25' },
  { id: 'oconnells', name: "Irish Bar O'Connell's", site: 'https://www.oconnells.fi', path: '/events/', mode: 'oc', pub: true, addr: 'Rautatienkatu 24' },
  { id: 'bistro-vilja', name: 'Bistro Vilja', site: 'https://www.bistrovilja.fi', path: '/tapahtumat', mode: 'squarespace', pub: true,
    venue: () => 'Bistro Vilja', addr: 'Hatanpään valtatie 40' },
  { id: 'john-scotts-ratina', name: "John Scott's Ratina", site: 'https://johnscotts.se', path: '/ratina/event/john-scotts-ratina-live/', mode: 'text', pub: true,
    dateLine: /^(?:(?:ma|ti|ke|to|pe|la|su)\.?\s+)?(\d{1,2})\.(\d{1,2})\.?\s+(?:(?<h>\d{1,2})[:.](?<mi>\d{2})\s+)?(?<t>[^\d\s].{1,120})$/i,
    venue: () => "John Scott's Ratina", addr: null },
  // Liigan kotiottelut Tampereella (Tappara, Ilves) kellonaikoineen liiga.fi:n ottelurajapinnasta (27.11.2026).
  // Rajapinnan vastaus on ~2 Mt, joten sen hakee GitHub Actions (liiga/update.mjs → nyt-data/liiga.json) ja Worker lukee tiedoston.
  // Nokia Arenan sivun Liiga-sarjakortissa ei ole aloitusaikoja; päällekkäiset ottelut poistetaan dedupeGames()-funktiolla.
  { id: 'liiga', name: 'Liiga', site: 'https://liiga.fi', path: '/api/v2/games', mode: 'liiga' },
  { id: 'bar-kotelo', name: 'Bar Kotelo', site: 'https://barkotelo.fi', path: '/keikat/', mode: 'text',
    dateLine: /^(?:(?:ma|ti|ke|to|pe|la|su)\.?\s+)?(\d{1,2})\.(\d{1,2})\.(20\d\d)$/i,
    venue: () => 'Bar Kotelo', addr: 'Sammonkatu 50' },
];
export const VERSION = '2026-11-30a';
const UA = 'MansessaNyt/0.1 (+https://mansessa.fi/nyt; tapahtumakooste, haku kerran 3 tunnissa)';
const MB_UA = 'MansessaNyt/0.1 ( https://mansessa.fi/nyt ; lasse33500@gmail.com )';
const TTL = 3 * 3600;
const GENERIC = /^(lue lisää|lisätietoja|liput|osta liput|osta lippu|read more|buy tickets|tickets|loppuunmyyty|sold out|›|→|»)$/i;

const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ndash: '–', mdash: '—', hellip: '…', euro: '€', auml: 'ä', ouml: 'ö', aring: 'å', Auml: 'Ä', Ouml: 'Ö', Aring: 'Å', eacute: 'é', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”' };
export function decode(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
    if (e[0] === '#') { const n = e[1].toLowerCase() === 'x' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return Number.isFinite(n) ? String.fromCodePoint(n) : m; }
    return ENT[e] ?? m;
  });
}
const clean = s => decode(s.replace(/<[^>]*>/g, ' ')).replace(/\s+/g, ' ').trim();

// HTML → tekstirivit, joissa linkit merkitty: \u0001URL\u0002teksti\u0003
export function linearize(html, base) {
  html = html.replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<(script|style|noscript|svg|template|head)[\s\S]*?<\/\1>/gi, ' ');
  html = html.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi, (m, attrs, inner) => {
    const h = /href\s*=\s*["']([^"']+)["']/i.exec(attrs);
    let url = h ? decode(h[1]) : '';
    try { url = new URL(url, base).href; } catch { url = ''; }
    return `\u0001${url}\u0002${clean(inner)}\u0003`;
  });
  html = html.replace(/<(br|\/p|\/div|\/li|\/h\d|\/span|\/time|li|p|div|h\d|article|\/article|section|\/section|tr|\/tr|td|\/td|dt|dd)\b[^>]*>/gi, '\n');
  html = html.replace(/<[^>]*>/g, ' ');
  return decode(html).replace(/[ \t\r\f\v]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{2,}/g, '\n');
}

export function textDate(t, today) {
  const m = /(?:^|[^\d])(\d{1,2})\.(\d{1,2})\.(?:\s*(20\d\d))?/.exec(t);
  if (!m) return null;
  const dd = +m[1], mm = +m[2]; if (dd < 1 || dd > 31 || mm < 1 || mm > 12) return null;
  let y = m[3] ? +m[3] : +today.slice(0, 4);
  let iso = `${y}-${pad(mm)}-${pad(dd)}`;
  if (!m[3] && iso < shiftDays(today, -60)) iso = `${y + 1}-${pad(mm)}-${pad(dd)}`;
  return iso;
}
function shiftDays(iso, n) { const d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function pad(n) { return String(n).padStart(2, '0'); }

export function parseCard(src, url, date, text, titles) {
  const t = text.replace(/\u0001[^\u0002]*\u0002([^\u0003]*)\u0003/g, '$1');
  const lines = t.split('\n').map(x => x.trim()).filter(Boolean);
  const DATEISH = /^(?:(?:ma|ti|ke|to|pe|la|su)\.?\s*)?\d{1,2}\s*[./]\s*\d{1,2}(?:\s*[./]\s*(?:\d{4})?)?\.?$/i;
  const NOTTITLE = /^(?:ma|ti|ke|to|pe|la|su)\.?$|^(?:ovet|alk|ovelta|liput|lue lisää|lisätietoja|loppuunmyyty|sold out|osta|k-?\d\d|s\s*\/|klo\b)|€|^(?:klubi|pakkahuone|tavara-asema|rataklubi|tullikamari)$|^\d{1,2}[:.]\d{2}(?:\s*[–-]\s*\d{1,2}[:.]\d{2})?$/i;
  const ok = x => x && x.length > 1 && !GENERIC.test(x) && !DATEISH.test(x) && !NOTTITLE.test(x);
  let title = titles.filter(ok).sort((a, b) => b.length - a.length)[0] || '';
  if (!title) title = lines.find(ok) || '';
  let doors = null, start = null;
  const dm = /Ovet(?:\s*klo)?\s*:?\s*(\d{1,2})[:.](\d{2})/i.exec(t);
  if (dm) doors = `${pad(dm[1])}:${dm[2]}`;
  const tt = t.replace(/Ovet(?:\s*klo)?\s*:?\s*\d{1,2}[:.]\d{2}(?:\s*[–-]\s*\d{1,2}[:.]\d{2})?/gi, ' ')
             .replace(/\(?(?:lämppäri|support|esiintyy)[^)\n]*\)?/gi, ' ');
  const sm = /klo\s*([01]?\d|2[0-3])[:.]([0-5]\d)/i.exec(tt) || /(?:^|[^\d.:/])([01]?\d|2[0-3]):([0-5]\d)(?![\d€])/.exec(tt);
  if (sm) start = `${pad(sm[1])}:${sm[2]}`;
  const num = s => s ? parseFloat(s.replace(',', '.')) : null;
  const pf = /alk\.?\s*(\d+(?:[,.]\d{1,2})?)\s*€/i.exec(t) || /(\d+(?:[,.]\d{1,2})?)\s*€/.exec(t);
  const pd = /Ovelta\s*:?\s*(\d+(?:[,.]\d{1,2})?)\s*€/i.exec(t);
  const age = (/(?:^|[\s(])(S\s*\/\s*K-?18|K-?18\s*\/\s*S|K-?18|K-?20|K-?16)(?=[\s),]|$)/i.exec(t) || [])[1];
  title = title.replace(/\b\d{1,2}\.\d{1,2}\.(?:\s*20\d\d)?/g, ' ').replace(/\b(?:ma|ti|ke|to|pe|la|su|mon|tue|wed|thu|fri|sat|sun)\b\.?/gi, ' ').replace(/osta liput|loppuunmyyty|sold out|buy tickets/gi, ' ').replace(/\s+/g, ' ').trim()
    .replace(/\s*(?:klo\s*)?\b([01]?\d|2[0-3])[:.][0-5]\d\s*$/, '').replace(/^(?:klo\s*)?([01]?\d|2[0-3])[:.][0-5]\d\s+/, '').replace(/\s+/g, ' ').trim();
  return {
    id: src.id + ':' + url.replace(/^https?:\/\/[^/]+/, ''),
    title, date, start, doors,
    venue: src.venue(t), place: src.name, addr: src.addr,
    price: num(pf && pf[1]), door: num(pd && pd[1]),
    free: /vapaa pääsy|maksuton|ilmainen/i.test(t),
    soldout: /loppuunmyyty|sold out/i.test(t),
    age: age ? age.replace(/\s/g, '').toUpperCase() : null,
    url, source: src.name,
  };
}

const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','source','track','wbr','param']);
// Kevyt elementtipuu: jokaiselle elementille [alku, loppu, vanhempi]
export function elementTree(html) {
  const nodes = [{ tag: '#root', s: 0, e: html.length, p: -1 }], stack = [0];
  const re = /<(\/?)([a-zA-Z][\w-]*)\b[^>]*?(\/?)>/g; let m;
  while ((m = re.exec(html))) {
    const tag = m[2].toLowerCase();
    if (m[1]) { // sulkeva
      for (let k = stack.length - 1; k > 0; k--) if (nodes[stack[k]].tag === tag) { for (let j = stack.length - 1; j >= k; j--) nodes[stack[j]].e = re.lastIndex; stack.length = k; break; }
    } else if (!VOID.has(tag) && !m[3]) {
      nodes.push({ tag, s: m.index, e: html.length, p: stack[stack.length - 1] }); stack.push(nodes.length - 1);
      if (tag === 'script' || tag === 'style') { const end = html.toLowerCase().indexOf('</' + tag, re.lastIndex); if (end > 0) re.lastIndex = end; }
    }
  }
  return nodes;
}


const CAT = { 'yokerho': 'Yökerho', 'konsertti-keikka': 'Keikka', 'klubi': 'Klubi', 'klubit': 'Klubi', 'tanssit': 'Tanssit', 'stand-up': 'Stand up', 'teatteri': 'Teatteri', 'muu-julkinen-tapahtuma': 'Muu tapahtuma', 'festivaali': 'Festivaali', 'disco': 'Disco' };
function byClass(h, tag, cls) {
  const all = byClassAll(h, tag, cls); return all.length ? all.join(' ') : null;
}
function byClassAll(h, tag, cls) {
  const re = new RegExp(`<${tag}\\b[^>]*class=["'][^"']*\\b${cls}\\b[^"']*["'][^>]*>([\\s\\S]*?)</${tag}>`, 'gi'); const out = []; let m;
  while ((m = re.exec(h))) out.push(m[1]);
  return out;
}
// Tullikamarin ja Tavara-aseman WordPress-teema: article.event-feed-item, h2.event-title, h2.event-artist (+span aika), li.event-venue
export function structured(ev, h) {
  const arts = byClassAll(h, 'h[1-6]', 'event-artist'), tit = byClass(h, 'h[1-6]', 'event-title');
  const art = arts.length ? arts.join('\u0004') : null;
  if (art == null && tit == null) return ev;
  let start = null;
  const artist = art != null ? clean(art.replace(/<span\b[^>]*>([\s\S]*?)<\/span>/gi, (m, x) => { const t = /([01]?\d|2[0-3])[:.]([0-5]\d)/.exec(clean(x)); if (t) { start = `${t[1].padStart(2, '0')}:${t[2]}`; return ' '; } return m; })) : '';
  const etitle = tit != null ? clean(tit) : '';
  const artistJ = artist.split('\u0004').map(x => x.trim()).filter(Boolean).join(', ');
  if (etitle && artistJ) {
    if (/:\s*$/.test(etitle)) { ev.title = etitle + ' ' + artistJ; ev.sub = null; }
    else { ev.title = artistJ; ev.sub = etitle; }
  } else ev.title = (artistJ || etitle);
  ev.title = ev.title.replace(/\s*:\s*$/, '').replace(/\s+/g, ' ').trim();
  if (start) ev.start = start;
  const v = byClass(h, 'li', 'event-venue'); if (v && clean(v)) ev.venue = ev.place === 'Tullikamari' ? (/^klubi$/i.test(clean(v)) ? 'Tullikamarin Klubi' : clean(v)) : ev.venue;
  const c = /event_category-([a-z0-9-]+)/.exec(h);
  if (c) ev.cat = CAT[c[1]] || c[1].replace(/-/g, ' ').replace(/^./, x => x.toUpperCase());
  return ev;
}

// Lähteet, joissa ohjelma on vapaata tekstiä: päivärivi aloittaa lohkon
export function parseTextBlocks(src, html, debug = false) {
  const base = src.site + src.path, today = todayHelsinki();
  const lin = linearize(html, base);
  const lines = lin.split('\n').map(l => l.trim()).filter(Boolean);
  const out = [];
  let cur = null;
  const flush = () => {
    if (!cur) return;
    const L = cur.lines;
    const links = []; const text = L.map(l => l.replace(/\u0001([^\u0002]*)\u0002([^\u0003]*)\u0003/g, (m, u, t) => { links.push(u); return t; })).filter(Boolean);
    const isMeta = l => /^(?:klo|keikat|ovet|liput|vapaa pääsy|loppuunmyyty|k-?1[68]|k-?20|s\b|\(.*\)$)|€/i.test(l);
    const titleLines = cur.inline ? [text[0].replace(/\s*\([^)]*€[^)]*\)\s*$/, '').replace(/\s*[–-]\s*$/, '')] : []; if (!cur.inline) for (const l of text) { if (isMeta(l)) break; if (l.length > 1 && !/^osta liput|^lue lisää/i.test(l)) titleLines.push(l); if (titleLines.length >= 4) break; }
    const tc = l => (l === l.toUpperCase() && /[A-ZÅÄÖ]{3}/.test(l)) ? l.toLowerCase().replace(/(^|[\s(\-/&+.'])([a-zåäöü])/g, (m, a, b) => a + b.toUpperCase()).replace(/\((\w{2,3})\)/g, (m, x) => '(' + x.toUpperCase() + ')') : l;
    let title = titleLines.map(tc).join(', ').replace(/\s+/g, ' ').trim();
    if (title.length > 160) title = title.slice(0, 157) + '…';
    const t = text.join('\n');
    const tm = /(?:klo|keikat:?\s*klo)\s*(\d{1,2})(?:[.:](\d{2}))?/i.exec(t);
    const dm = /ovet:?\s*(?:klo\s*)?(\d{1,2})[.:](\d{2})/i.exec(t);
    const pm = /(\d+(?:[,.]\d{1,2})?)\s*(?:\/\s*\d+(?:[,.]\d{1,2})?)?\s*€/.exec(t);
    const tix = links.find(u => /tiketti\.fi|lippu\.fi|kide\.app|liveto|ticketmaster/i.test(u));
    const ev = {
      id: src.id + ':' + cur.date + ':' + title.slice(0, 40), title, date: cur.date,
      start: cur.inline ? cur.start || src.start || null : tm ? `${pad(tm[1])}:${tm[2] || '00'}` : null, doors: dm ? `${pad(dm[1])}:${dm[2]}` : null,
      venue: src.venue(t), place: src.name, addr: src.addr,
      price: pm ? parseFloat(pm[1].replace(',', '.')) : null, door: null,
      free: !!src.free || /vapaa pääsy|maksuton|ilmainen/i.test(t), soldout: /loppuunmyyty|sold out/i.test(t),
      age: (/(?:^|[\s(])(K-?18|K-?20|S\s*\/\s*K-?18)(?=[\s),]|$)/i.exec(t) || [])[1] || null,
      url: tix || base, source: src.name, cat: src.pub ? 'Pubikeikka' : /klubi|disco|dj\b/i.test(title) ? 'Klubi' : 'Keikka',
    };
    if (debug) ev._txt = t.slice(0, 400);
    if (title && ev.date >= shiftDays(today, -1)) out.push(ev);
  };
  let started = !src.after;
  for (const l of lines) {
    const plain = l.replace(/\u0001[^\u0002]*\u0002([^\u0003]*)\u0003/g, '$1').trim();
    if (!started) { started = src.after.test(plain); continue; }
    const m = src.dateLine.exec(plain);
    if (m && m.groups && m.groups.t) {
      flush();
      const dd = +m[1], mm = +m[2];
      const date = dd >= 1 && dd <= 31 && mm >= 1 && mm <= 12 ? textDate(`${dd}.${mm}.`, today) : null;
      cur = date ? { date, lines: [m.groups.t.trim()], inline: true, start: m.groups.h ? `${pad(m.groups.h)}:${m.groups.mi}` : null } : null;
      continue;
    }
    if (m) {
      flush();
      let date;
      if (m[3]) date = `${m[3]}-${pad(m[2])}-${pad(m[1])}`; else date = textDate(`${m[1]}.${m[2]}.`, today);
      cur = date ? { date, lines: [] } : null;
      continue;
    }
    if (cur) { cur.lines.push(l); if (cur.lines.length > 25) { flush(); cur = null; } }
  }
  flush();
  return out;
}

export function parseListing(src, html, debug = false) {
  html = html.replace(/<!--[\s\S]*?-->/g, m => ' '.repeat(m.length));
  const base = src.site + src.path;
  const nodes = elementTree(html);
  const anchors = []; // {node, url, d, text}
  nodes.forEach((n, i) => {
    if (n.tag !== 'a') return;
    const open = html.slice(n.s, html.indexOf('>', n.s) + 1);
    const h = /href\s*=\s*["']([^"']+)["']/i.exec(open); if (!h) return;
    let u; try { u = new URL(decode(h[1]), base).href; } catch { return; }
    const d = src.link.exec(u); if (!d) return;
    anchors.push({ i, url: u.includes('?') ? u : u.replace(/\/?$/, '/'), d, text: clean(html.slice(n.s, n.e)) });
  });
  const today = todayHelsinki();
  const containsOther = (n, url) => anchors.some(a => a.url !== url && nodes[a.i].s >= n.s && nodes[a.i].e <= n.e);
  const groups = new Map(); // avain → {url, list, node}
  for (const a of anchors) {
    let key, node;
    if (src.group === 'container') {
      // nouse kunnes elementissä on otsikko ja päivämäärä
      let cur = a.i;
      while (nodes[cur].p > 0) {
        const h = html.slice(nodes[cur].s, nodes[cur].e);
        if (/<h[1-6]\b/i.test(h) && /\b\d{1,2}\.\d{1,2}\./.test(clean(h))) break;
        const par = nodes[nodes[cur].p];
        if (['body', 'html', 'main'].includes(par.tag) || par.e - par.s > 30000) break;
        cur = nodes[cur].p;
      }
      key = 'n' + cur; node = cur;
    } else key = a.url;
    if (!groups.has(key)) groups.set(key, { url: a.url, list: [], node });
    groups.get(key).list.push(a);
  }
  const out = [];
  for (const [, g] of groups) {
    let best = g.node;
    if (best == null) {
      // nouse ensimmäisestä linkistä ylöspäin niin kauan kuin elementti ei sisällä muiden tapahtumien linkkejä
      let cur = g.list[0].i; best = cur;
      while (nodes[cur].p > 0) {
        const par = nodes[nodes[cur].p];
        if (['body', 'html', 'main'].includes(par.tag) || containsOther(par, g.url) || par.e - par.s > 20000) break;
        cur = nodes[cur].p; best = cur;
      }
    }
    const n = nodes[best];
    const chunk = html.slice(n.s, n.e);
    const text = linearize(chunk, base);
    let date = null;
    const d = g.list[0].d;
    if (src.dateFrom !== 'text' && d && d[3]) date = `${d[3]}-${pad(d[2])}-${pad(d[1])}`;
    else date = textDate(text.replace(/[\u0001-\u0003]/g, ' '), today);
    if (!date) continue;
    const heads = [...chunk.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map(m => clean(m[1])).filter(Boolean);
    const ev = parseCard(src, g.url, date, text, heads.length ? heads : g.list.map(a => a.text));
    structured(ev, chunk);
    if (src.skip && src.skip.test(ev.title + ' ' + g.url)) continue;
    if (src.perLink && src.perLink.test(ev.title + ' ' + g.url)) {
      // sarjakortti (Liiga, MM-kisat): tekstissä rivejä "|URL|pp.kk.vvvv Koti – Vieras|" – jokainen oma ottelunsa
      const games = [...text.matchAll(/\u0001?(https?:[^\u0001-\u0003|\s]+)[\u0001-\u0003|]+\s*(\d{1,2})\.(\d{1,2})\.(20\d\d)\s+([^\u0001-\u0003|\n]{3,80})/g)];
      const seen = new Set();
      for (const m of games) {
        const dt = `${m[4]}-${pad(m[3])}-${pad(m[2])}`;
        if (dt < today || seen.has(m[1])) continue; seen.add(m[1]);
        const name = m[5].trim();
        out.push(Object.assign({}, ev, { id: src.id + ':' + m[1], url: m[1], date: dt, start: null, title: name, sub: null, kind: 'Urheilu' }));
      }
      if (seen.size) continue;
      if (/^select event$/i.test(ev.title)) ev.title = heads.find(h => !/^select event$/i.test(h)) || ev.title;
    }
    if (src.perLink && src.perLink.test(ev.title) && g.list.length > 1) {
      // sarjakortti (esim. Liiga): jokainen lippulinkki on oma ottelunsa, päivä linkin tekstistä tai sen ympäriltä
      for (const a of g.list) {
        let dt = textDate(a.text, today);
        if (!dt) { const par = nodes[nodes[a.i].p]; dt = textDate(clean(html.slice(par.s, par.e)), today); }
        if (!dt) continue;
        const tm = /([01]?\d|2[0-3])[:.]([0-5]\d)/.exec(a.text);
        out.push(Object.assign({}, ev, { id: src.id + ':' + a.url, url: a.url, date: dt, start: tm ? `${pad(tm[1])}:${tm[2]}` : null, sub: clean(a.text).slice(0, 80) }));
      }
      continue;
    }
    if (debug) { ev._txt = text.replace(/[\u0001-\u0003]/g, '|').slice(0, 600); ev._html = chunk.replace(/<(img|svg|source|picture)\b[^>]*>/gi, '').replace(/\s(?!class=)[\w:-]+=("[^"]*"|'[^']*')/g, '').replace(/\s+/g, ' ').slice(0, 900); }
    out.push(ev);
  }
  return out;
}

// Squarespace-tapahtumalista (Bar K): HTML (article.eventlist-event); JSON-haara vain testejä varten
const hkiParts = ms => { const f = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Helsinki', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(ms)); return { date: f.slice(0, 10), time: f.slice(11, 16) }; };
const sqTitle = t => clean(t).replace(/^(?:ma|ti|ke|to|pe|la|su)\.?\s+\d{1,2}\.\d{1,2}\.?(?:\s*[–-]\s*\d{1,2}\.\d{1,2}\.?)?\s*/i, '')
  .replace(/^(.*)$/, x => (x === x.toUpperCase() && /[A-ZÅÄÖ]{3}/.test(x)) ? x.toLowerCase().replace(/(^|[\s(\-/&+.'])([a-zåäöü])/g, (m, a, b) => a + b.toUpperCase()) : x);
export function parseSquarespace(src, body, debug = false) {
  const today = todayHelsinki(), out = [];
  const mk = (title, date, start, url) => {
    title = sqTitle(title);
    if (!title || !date || date < today) return;
    if (/yksityistilaisuus|private event|suljettu|lomailee|kiinni\b/i.test(title)) return;
    out.push({ id: src.id + ':' + url, title, date, start, doors: null, venue: src.venue(title), place: src.name, addr: src.addr,
      price: null, door: null, free: false, soldout: false, age: null, url, source: src.name, cat: src.pub ? 'Pubikeikka' : 'Keikka' });
  };
  let j = null; try { j = JSON.parse(body); } catch {}
  if (j) {
    for (const it of [...(j.upcoming || []), ...(j.items || [])]) {
      if (!it || !it.startDate) continue;
      const p = hkiParts(it.startDate);
      mk(it.title || '', p.date, p.time, new URL(it.fullUrl || src.path, src.site).href);
    }
  } else {
    for (const ch of String(body).split(/<article\b(?=[^>]*eventlist-event)/i).slice(1)) {
      const a = /class="[^"]*eventlist-title[^"]*"[\s\S]*?<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i.exec(ch);
      const d = /datetime="(20\d\d-\d\d-\d\d)"/i.exec(ch);
      const t = /event-time-24hr[^>]*>\s*(\d{1,2}:\d{2})/i.exec(ch);
      if (a && d) mk(a[2], d[1], t ? (t[1].length === 4 ? '0' + t[1] : t[1]) : null, new URL(decode(a[1]), src.site).href);
    }
  }
  const seen = new Set();
  return out.filter(e => !seen.has(e.id) && seen.add(e.id));
}

// Tampere-talon WordPress-syöte (events/v1/feed): id, title, description, start_date. Kuvausta ei tallenneta,
// siitä päätellään vain tyyppi ja genre. Linkki ?p=<id> ohjaa tapahtumasivulle.
export function parseTTFeed(src, body) {
  const today = todayHelsinki(), out = [];
  let j; try { j = JSON.parse(body); } catch { return out; }
  for (const it of (j && j.events) || []) {
    const m = /^(20\d\d-\d\d-\d\d)[ T](\d\d):(\d\d)/.exec(it.start_date || '');
    if (!m || m[1] < today || !it.title) continue;
    const title = clean(decode(String(it.title)));
    const d = clean(decode(String(it.description || '').replace(/<[^>]*>/g, ' '))).toLowerCase();
    let cat = 'Konsertti';
    if (/näyttely|messut|seminaari|kongressi|konferenssi|rekrytointi|ura\b|luento|myyjäiset|lounas|brunssi|esittäytyy|kirjafestar|tanssiaiset|messu\b/.test(d + ' ' + title.toLowerCase())) cat = 'Muu tapahtuma';
    else if (/baletti|tanssiteos|tanssiesitys|teatteri|näytelmä|musikaali|ooppera|stand ?up|komiikka|sirkus|esitys/.test(d + ' ' + title.toLowerCase())) cat = 'Teatteri';
    const ev = { id: src.id + ':' + it.id + ':' + m[1] + m[2] + m[3], title, date: m[1], start: `${m[2]}:${m[3]}`, doors: null,
      venue: 'Tampere-talo', place: src.name, addr: src.addr, price: null, door: null, free: /vapaa pääsy|maksuton|ilmainen/.test(d),
      soldout: /loppuunmyyty/.test(d), age: null, url: `${src.site}/?p=${it.id}`, source: src.name, cat };
    if (cat === 'Konsertti') { const g = descGenre('<p>' + d + '</p>', 5); if (g) ev.genre = g; }
    out.push(ev);
  }
  // näyttelyt ym. toistuvat lähes joka päivä: jos sama nimi ≥ 5 kertaa (tai Muu ≥ 2), näytetään vain ensimmäinen
  const cnt = {}; for (const e of out) cnt[e.title] = (cnt[e.title] || 0) + 1;
  const seen = new Set();
  return out.filter(e => {
    const rep = cnt[e.title] >= 5 || (e.cat === 'Muu tapahtuma' && cnt[e.title] >= 2);
    if (!rep) return true;
    if (seen.has(e.title)) return false;
    seen.add(e.title); if (cnt[e.title] >= 5) { e.cat = 'Muu tapahtuma'; e.sub = 'Useana päivänä'; delete e.genre; }
    return true;
  });
}

// Tampereen Komediateatteri: ohjelmistokortit (div.show_serie_card), joissa esityssarjan seuraava näytös.
// Täysi päivä vuosineen napin aria-labelista "Osta liput näytökseen X 21.11.2026 klo 14.00".
export function parseKomedia(src, html) {
  const today = todayHelsinki(), out = [];
  for (const ch of String(html).split(/<div\s+class="show_serie_card/i).slice(1)) {
    const a = /class="title"[^>]*>\s*<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i.exec(ch);
    if (!a) continue;
    const title = clean(decode(a[2]));
    let date = null, start = null;
    const al = /aria-label="[^"]*?(\d{1,2})\.(\d{1,2})\.(20\d\d)\s+klo\s+(\d{1,2})[.:](\d{2})"/i.exec(ch);
    if (al) { date = `${al[3]}-${pad(al[2])}-${pad(al[1])}`; start = `${pad(al[4])}:${al[5]}`; }
    else {
      const d = /class="date"[^>]*>([^<]*)</i.exec(ch), t = /class="time"[^>]*>[^<\d]*(\d{1,2})[.:](\d{2})/i.exec(ch);
      if (d) date = textDate(d[1], today); if (t) start = `${pad(t[1])}:${t[2]}`;
    }
    if (!date || date < today) continue;
    const stage = clean(decode((/class="venue"[\s\S]*?<span>([^<]*)<\/span>/i.exec(ch) || [])[1] || ''));
    const palatsi = /palatsi/i.test(stage);
    const tix = (/class="proceed"[^>]*href="([^"]+)"|href="([^"]+)"[^>]*class="proceed"/i.exec(ch) || []);
    const cat = /konsertti|big band|jazz|joulun hetki|festival|orkesteri|kuoro/i.test(title) && !/stand ?up|show k18/i.test(title) ? 'Konsertti' : 'Teatteri';
    out.push({ id: src.id + ':' + a[1], title, sub: 'Seuraava näytös' + (stage && !palatsi ? ' · ' + stage : ''), date, start, doors: null,
      venue: palatsi ? 'Komediateatterin Palatsi' : 'Tampereen Komediateatteri', place: src.name, addr: palatsi ? 'Hämeenkatu 30' : src.addr,
      price: null, door: null, free: false, soldout: /loppuunmyyty|sold_out|soldout/i.test(ch.replace(/class="available"[\s\S]*$/i, '')) && !/class="available"/i.test(ch),
      age: /\bK-?18\b/i.test(title) ? 'K18' : null, url: decode(a[1]), tickets: decode(tix[1] || tix[2] || '') || null, source: src.name, cat });
  }
  return out;
}

// Tampereen Teatteri: sivuston oma kalenteripyyntö (admin-ajax, action tt_fetch_calendar_events, 10 näytöstä / sivu).
// Päiväotsikko <h3>, sen alla div.row.show: h4 a (näytelmä), p.time "KLO 19.00" + näyttämö, p.status.
export function parseTT(src, html) {
  const today = todayHelsinki(), out = [];
  const parts = String(html).split(/(<h3\b[^>]*>[\s\S]*?<\/h3>)/i);
  let date = null;
  for (const part of parts) {
    const h = /^<h3\b[^>]*>([\s\S]*?)<\/h3>$/i.exec(part);
    if (h) { const t = clean(decode(h[1])); const m = /(\d{1,2})\.(\d{1,2})\.(20\d\d)/.exec(t); date = m ? `${m[3]}-${pad(m[2])}-${pad(m[1])}` : textDate(t, today); continue; }
    if (!date || date < today) continue;
    for (const ch of part.split(/<div\s+class="row show/i).slice(1)) {
      const a = /<h4[^>]*>\s*<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i.exec(ch);
      if (!a) continue;
      const tl = clean(decode(((/class="time"[^>]*>([\s\S]*?)<\/p>/i.exec(ch) || [])[1] || '').replace(/<[^>]*>/g, ' ')));
      const tm = /(\d{1,2})[.:](\d{2})/.exec(tl);
      const stage = tl.replace(/^.*?\d{1,2}[.:]\d{2}\s*/, '').trim();
      const st = clean(decode(((/class="status"[^>]*>([\s\S]*?)<\/p>/i.exec(ch) || [])[1] || '').replace(/<[^>]*>/g, ' ')));
      const title = clean(decode(a[2]));
      out.push({ id: src.id + ':' + a[1] + ':' + date + (tm ? tm[1] + tm[2] : ''), title, sub: stage || null, date, start: tm ? `${pad(tm[1])}:${tm[2]}` : null, doors: null,
        venue: 'Tampereen Teatteri', place: src.name, addr: src.addr, price: null, door: null, free: false,
        soldout: /loppuunmyyty|ei lippuja/i.test(st), age: null, url: new URL(decode(a[1]), src.site).href, source: src.name,
        cat: /konsertti|musiikki-ilta/i.test(title) && !/musikaali/i.test(title) ? 'Konsertti' : 'Teatteri' });
    }
  }
  return out;
}
// TTT-klubi: lomakkeen admin-ajax-pyyntö (action esityskalenterifiltteri, kategoria 25, paikka 42), JSON { result: HTML, max_pages }.
// Rivi div.kalenteri-esitysrivi: p.esitysrivi__date "TO 19.11.", p.esitysrivi__time "KLO 18:30", p.esitysrivi__title a, span.esitysrivi_ticket_text.
export function parseTTT(src, html) {
  const today = todayHelsinki(), out = [];
  for (const ch of String(html).split(/<div[^>]*class="[^"]*kalenteri-esitysrivi/i).slice(1)) {
    const d = /class="esitysrivi__date"[^>]*>([^<]*)</i.exec(ch);
    const t = /class="esitysrivi__time"[^>]*>[^<\d]*(\d{1,2})[.:](\d{2})/i.exec(ch);
    const a = /class="esitysrivi__title"[^>]*>[\s\S]*?<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i.exec(ch);
    if (!d || !a) continue;
    const date = textDate(d[1], today);
    if (!date || date < today) continue;
    const title = clean(decode(a[2]));
    const st = clean(decode((/esitysrivi_ticket_text"[^>]*>([^<]*)</i.exec(ch) || [])[1] || ''));
    const music = /\bfeat\.?|\btrio\b|kvartetti|quartet|\bband\b|konsertti|orkesteri|jazz|blues|levynjulkaisu|& [A-ZÅÄÖ]/i.test(title) && !/stand ?up/i.test(title);
    out.push({ id: src.id + ':' + a[1] + ':' + date + (t ? t[1] + t[2] : ''), title, date, start: t ? `${pad(t[1])}:${t[2]}` : null, doors: null,
      venue: 'TTT-klubi', place: src.name, addr: src.addr, price: null, door: null, free: false,
      soldout: /loppuunmyyty/i.test(st), age: null, url: decode(a[1]), source: src.name, cat: music ? 'Konsertti' : 'Teatteri' });
  }
  return out;
}

const stripTags = h => clean(decode(String(h || '').replace(/<[^>]*>/g, ' ')));
const baseEv = (src, o) => Object.assign({ doors: null, place: src.name, addr: src.addr, price: null, door: null, free: false, soldout: false, age: null, source: src.name, sub: null }, o);
// Vastavirta-klubi (etusivu): div.vv-custom-events > h3 "27.11.2026 20:00 - Bändi (23.00), Bändi …", p "Tapahtumapaikka: …", p "Liput: 15 € / 18 €", linkit (cluby, Facebook)
export function parseVV(src, html) {
  const today = todayHelsinki(), out = [];
  for (const ch of String(html).split(/<div[^>]*class="[^"]*vv-custom-events/i).slice(1)) {
    const h = /<h3[^>]*>([\s\S]*?)<\/h3>/i.exec(ch); if (!h) continue;
    const m = /^(\d{1,2})\.(\d{1,2})\.(20\d\d)\s+(\d{1,2})[.:](\d{2})\s*[-–]\s*(.+)$/.exec(stripTags(h[1])); if (!m) continue;
    const date = `${m[3]}-${pad(m[2])}-${pad(m[1])}`; if (date < today) continue;
    const title = m[6].replace(/\s*\(\s*\d{1,2}[.:]\d{2}\s*\)/g, '').replace(/\s+,/g, ',').trim();
    const place = stripTags((/Tapahtumapaikka:\s*([^<]*)/i.exec(ch) || [])[1]);
    const lp = stripTags((/Liput:\s*([^<]*)/i.exec(ch) || [])[1]);
    const pm = /(\d+(?:[,.]\d+)?)\s*€/.exec(lp);
    const links = [...ch.matchAll(/href="([^"]+)"/gi)].map(x => decode(x[1]));
    const up = /yläkerta|terassi/i.test(place);
    out.push(baseEv(src, { id: src.id + ':' + date + m[4] + ':' + title.slice(0, 30), title, sub: place ? (up ? 'Yläkerta (Terassi Pub)' : 'Alakerta') : null, date, start: `${pad(m[4])}:${m[5]}`,
      venue: 'Vastavirta-klubi', price: pm ? parseFloat(pm[1].replace(',', '.')) : null, free: /ilmai|vapaa pääsy/i.test(ch),
      url: links.find(u => /cluby|tiketti|lippu\.fi/.test(u)) || links.find(u => /facebook\.com\/events/.test(u)) || src.site + '/',
      cat: up ? 'Pubikeikka' : 'Keikka' }));
  }
  return out;
}
// Tanssiteatteri MD (Hällä-näyttämö): article.naytos (luokka esityspaikka-<paikka>), h2.event-title a, span.event-date "19.11.2026" ja "18:00", a.btn lippu.fi
export function parseMD(src, html) {
  const today = todayHelsinki(), out = [];
  for (const ch of String(html).split(/<article\b(?=[^>]*\bnaytos\b)/i).slice(1)) {
    const a = /class="[^"]*event-title[^"]*"[^>]*>\s*<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/i.exec(ch); if (!a) continue;
    const ds = [...ch.matchAll(/class="event-date"[^>]*>([\s\S]*?)<\/span>/gi)].map(x => stripTags(x[1])).join(' ');
    const d = /(\d{1,2})\.(\d{1,2})\.(20\d\d)/.exec(ds), t = /(\d{1,2})[:.](\d{2})(?!\.\d)/.exec(ds.replace(/\d{1,2}\.\d{1,2}\.20\d\d/, ''));
    if (!d) continue;
    const date = `${d[3]}-${pad(d[2])}-${pad(d[1])}`; if (date < today) continue;
    const halla = /esityspaikka-halla/i.test(ch.slice(0, 600));
    const title = stripTags(a[2]);
    out.push(baseEv(src, { id: src.id + ':' + a[1] + ':' + date + (t ? t[1] + t[2] : ''), title: title === title.toUpperCase() && /[A-ZÅÄÖ]{3}/.test(title) ? title[0] + title.slice(1).toLowerCase() : title,
      sub: 'Tanssiteatteri MD', date, start: t ? `${pad(t[1])}:${t[2]}` : null, venue: halla ? 'Hällä-näyttämö' : 'Tanssiteatteri MD', url: decode(a[1]), cat: 'Teatteri' }));
  }
  return out;
}
// O'Connell's: ul.evts > li.event: div.date "22.11", h3, p "Starts at: 11/22/26 16:00". Vain "Live Events" (ei Big Screen -urheilulähetyksiä).
export function parseLiiga(src, json, today = todayHelsinki()) {
  let arr; try { arr = typeof json === 'string' ? JSON.parse(json) : json; } catch { return []; }
  if (!Array.isArray(arr)) return [];
  const out = [];
  for (const g of arr) {
    const r = g && g.iceRink || {};
    if (!/^tampere$/i.test(String(r.city || '').trim())) continue;
    // paikallinen aika on rajapinnassa homeTeam.gameStartDateTime-kentässä; varalla UTC-kenttä start muunnettuna Helsingin aikaan
    let loc = g.gameStartDateTime || (g.homeTeam && g.homeTeam.gameStartDateTime) || '';
    if (!loc && g.start) { const d = new Date(g.start); if (!isNaN(d)) loc = d.toLocaleString('sv-SE', { timeZone: 'Europe/Helsinki' }).replace(' ', 'T'); }
    const m = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2})/.exec(String(loc));
    if (!m || m[1] < today || g.ended) continue;
    const home = g.homeTeam && g.homeTeam.teamName, away = g.awayTeam && g.awayTeam.teamName;
    if (!home || !away) continue;
    out.push(baseEv(src, { id: src.id + ':' + g.id, title: `${home} – ${away}`, date: m[1], start: `${m[2]}:${m[3]}`,
      venue: /nokia|kansi\s*are/i.test(r.name || '') || !r.name ? 'Nokia Arena' : r.name, place: /nokia|kansi\s*are/i.test(r.name || '') || !r.name ? 'Nokia Arena' : r.name, addr: r.streetAddress || undefined, kind: 'Urheilu', cat: 'Jääkiekko',
      sub: 'Liiga' + (g.serie && !/runkosarja/i.test(g.serie) ? ' · ' + String(g.serie).toLowerCase() : ''),
      url: /^https:\/\//.test(g.buyTicketsUrl || '') ? g.buyTicketsUrl : 'https://liiga.fi/fi/ottelut' }));
  }
  return out;
}
// Sama ottelu Nokia Arenan sivulta (ilman kellonaikaa) ja Liigasta (kellonajalla): pidetään Liigan versio.
const teamsOf = s => String(s || '').toLowerCase().split(/\s*[–—-]\s*|\s+vs\.?\s+/).map(x => x.trim()).filter(Boolean);
export function dedupeGames(events) {
  const lg = events.filter(e => String(e.id).startsWith('liiga:'));
  if (!lg.length) return events;
  const key = new Set(lg.map(e => e.date + '|' + teamsOf(e.title).sort().join('|')));
  return events.filter(e => {
    if (String(e.id).startsWith('liiga:') || e.kind !== 'Urheilu') return true;
    const t = teamsOf(e.title).sort();
    return !(t.length === 2 && key.has(e.date + '|' + t.join('|')));
  });
}

export function parseOC(src, html) {
  const today = todayHelsinki(), out = [];
  const H = String(html), first = H.search(/<li[^>]*class="[^"]*\bevent\b/i);
  const bs = first < 0 ? -1 : H.slice(first).search(/Big Screen/i);
  const live = bs < 0 ? H : H.slice(0, first + bs);
  for (const ch of live.split(/<li[^>]*class="[^"]*\bevent\b/i).slice(1)) {
    const h = /<h3[^>]*>([\s\S]*?)<\/h3>/i.exec(ch); if (!h) continue;
    const m = /Starts at:\s*(\d{1,2})\/(\d{1,2})\/(\d{2})\s+(\d{1,2}):(\d{2})/i.exec(stripTags(ch)); if (!m) continue;
    const date = `20${m[3]}-${pad(m[1])}-${pad(m[2])}`; if (date < today) continue;
    const title = stripTags(h[1]);
    if (/private event|yksityistilaisuus|suljettu tilaisuus/i.test(title)) continue;
    out.push(baseEv(src, { id: src.id + ':' + date + ':' + title.slice(0, 30), title, date, start: `${pad(m[4])}:${m[5]}`, venue: "O'Connell's",
      url: src.site + src.path, cat: /quiz|visa|discount|alennus|karaoke/i.test(title) ? 'Muu tapahtuma' : 'Pubikeikka' }));
  }
  return out;
}

async function robotsAllows(src, ctx) {
  try {
    const r = await cachedFetch(src.site + '/robots.txt', ctx, 24 * 3600);
    if (!r.ok) return true;
    const txt = await r.text();
    let applies = false; const dis = [], allow = [];
    for (const line of txt.split('\n')) {
      const [k, ...v] = line.split(':'); const val = v.join(':').trim();
      if (/^user-agent$/i.test(k.trim())) applies = val === '*' || /mansessa/i.test(val);
      else if (applies && /^disallow$/i.test(k.trim()) && val) dis.push(val);
      else if (applies && /^allow$/i.test(k.trim()) && val) allow.push(val);
    }
    const rx = p => new RegExp('^' + p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$'));
    // pisin osuva sääntö voittaa (Allow ohittaa yhtä pitkän tai lyhyemmän Disallow'n)
    const d = Math.max(-1, ...dis.filter(p => rx(p).test(src.path)).map(p => p.length));
    const a = Math.max(-1, ...allow.filter(p => rx(p).test(src.path)).map(p => p.length));
    return d < 0 || a >= d;
  } catch { return true; }
}

// Ei Cache API:a: haku tehdään vain kerran vuorokaudessa, ja välimuistikutsut kuluttaisivat Workers-ilmaistason 50 alipyynnön kiintiötä
async function cachedFetch(url, ctx, ttl = TTL) {
  return fetch(url, { headers: { 'User-Agent': UA, 'Accept': 'text/html,*/*' }, cf: { cacheTtl: ttl } });
}

// Pääkategoria: Keikka · Klubi · Teatteri · Urheilu · Muu
const SPORT = /liiga|runkosarja|ottelu|uecl|uefa|conference league|veikkausliiga|jalkapallo|salibandy|floorball|jääkiekko|hockey|\bWFC\b|MM-kilpailut|playoff|pudotuspeli|koripallo|lentopallo|futsal/i;
export function classify(e) {
  const t = (e.title || '') + ' ' + (e.sub || '') + ' ' + (e.cat || '');
  let k = 'Keikka';
  if (e.kind === 'Urheilu' || SPORT.test(t + ' ' + (e.url || ''))) k = 'Urheilu';
  else if (/teatteri|näytelmä|ooppera|baletti|musikaali|stand ?up|komiikka|improvisaatio|\bimpro|komedia|naurat/i.test(t)) k = 'Teatteri';
  else if (/muu tapahtuma|sarjakuva|salonki|markkinat|basaari|joulumyyjäiset|runoraati|levyraati|runoilta|lausunta|messut|luento|keskustelu|tietovisa|visailu|viihdevisa|pubivisa|\bvisa\b|bingo|työpaja/i.test(t)) k = 'Muu';
  else if (/yökerho|klubi|club|disco|\bdj\b|dj:t|dj's|dj:s|tanssit|karaoke/i.test(t.replace(/pubikeikka/ig, ''))) k = 'Klubi';
  e.kind = k;
  // pubikeikat ovat keikkoja; sivulla Keikat-välilehden suodatin Isot paikat / Pubit (Lasse 20.11.)
  if (k === 'Keikka' && /pubikeikka/i.test(e.cat || '')) e.pub = true; else delete e.pub;
  if (k !== 'Keikka') delete e.genre;
  return e;
}
function todayHelsinki() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Helsinki' }).format(new Date());
}

// Päivitys kahdessa erässä (Lasse 19.11.: klo 2 ja 3), jotta Workers-ilmaistason 50 alipyynnön raja riittää
export const GROUP_B = new Set(['bistro-vilja', 'john-scotts-ratina', 'vastavirta', 'paappa', 'tanssiteatteri-md', 'oconnells', 'bar-k', 'kujakolli', 'pub-simon', 'maanalainen', 'komediateatteri', 'tampereen-teatteri', 'ttt-klubi']);
const inGroup = (src, g) => !g || g === 'all' || (g === 'b') === GROUP_B.has(src.id);
export async function collect(ctx, debug = false, group = 'all', env = null) {
  const today = todayHelsinki();
  const status = {};
  const lists = await Promise.all(SOURCES.filter(src => inGroup(src, group)).map(async src => {
    try {
      if (src.mode !== 'liiga' && !(await robotsAllows(src, ctx))) { status[src.id] = 'robots.txt kieltää'; return []; }
      if (src.mode === 'tt' || src.mode === 'ttt') {
        const AJ = { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' };
        const [y, mo, da] = today.split('-');
        let ev = [];
        for (let p = 1; p <= (src.pages || 3); p++) {
          const body = src.mode === 'tt'
            ? 'action=tt_fetch_calendar_events&params=' + encodeURIComponent(JSON.stringify({ date: `${da}.${mo}.${y}`, stage: '', genre: '', page: p, show_id: 0 }))
            : 'action=esityskalenterifiltteri&eventdate=noselecteddate&includecategory%5B%5D=25&includevenue%5B%5D=42&paged=' + p;
          const r = await fetch(src.site + src.path, { method: 'POST', body, headers: AJ });
          if (!r.ok) { if (p === 1) { status[src.id] = 'HTTP ' + r.status; return []; } break; }
          const txt = await r.text();
          let html = txt, max = 99;
          if (src.mode === 'ttt') { try { const j = JSON.parse(txt); html = j.result || ''; max = +j.max_pages || 1; } catch { html = ''; } }
          const got = src.mode === 'tt' ? parseTT(src, html) : parseTTT(src, html);
          ev = ev.concat(got);
          if (!got.length || p >= max) break;
        }
        const seen = new Set(); ev = ev.filter(e => !seen.has(e.id) && seen.add(e.id));
        status[src.id] = ev.length; return ev;
      }
      if (src.mode === 'vv' || src.mode === 'md' || src.mode === 'oc') {
        const r = await cachedFetch(src.site + src.path, ctx);
        if (!r.ok) { status[src.id] = 'HTTP ' + r.status; return []; }
        const t = await r.text();
        const ev = src.mode === 'vv' ? parseVV(src, t) : src.mode === 'md' ? parseMD(src, t) : parseOC(src, t);
        status[src.id] = ev.length; return ev;
      }
      if (src.mode === 'komedia') {
        const r = await cachedFetch(src.site + src.path, ctx);
        if (!r.ok) { status[src.id] = 'HTTP ' + r.status; return []; }
        const ev = parseKomedia(src, await r.text()); status[src.id] = ev.length; return ev;
      }
      if (src.mode === 'liiga') {
        if (!env || !env.ASSETS) { status[src.id] = 'ei tiedostoa'; return []; }
        const r = await env.ASSETS.fetch('https://assets.local/nyt-data/liiga.json');
        if (!r.ok) { status[src.id] = 'tiedosto HTTP ' + r.status; return []; }
        const ev = (await r.json()).filter(e => e.date >= today); status[src.id] = ev.length; return ev;
      }
      if (src.mode === 'ttfeed') {
        const r = await cachedFetch(src.site + src.path, ctx);
        if (!r.ok) { status[src.id] = 'HTTP ' + r.status; return []; }
        const ev = parseTTFeed(src, await r.text()); status[src.id] = ev.length; return ev;
      }
      if (src.mode === 'squarespace') {
        let ev = [];
        // robots.txt kieltää ?format=json -osoitteet → luetaan tavallinen HTML-sivu
        { const rh = await cachedFetch(src.site + src.path, ctx); if (!rh.ok) { status[src.id] = 'HTTP ' + rh.status; return []; } ev = parseSquarespace(src, await rh.text(), debug); }
        status[src.id] = ev.length;
        return ev;
      }
      const r = await cachedFetch(src.site + src.path, ctx);
      if (!r.ok) { status[src.id] = 'HTTP ' + r.status; return []; }
      const html = await r.text();
      const ev = src.mode === 'text' ? parseTextBlocks(src, html, debug) : parseListing(src, html, debug);
      status[src.id] = ev.length;
      return ev;
    } catch (e) { status[src.id] = 'virhe: ' + e.message; return []; }
  }));
  const events = dedupeGames(lists.flat().map(classify).filter(e => e.date >= today))
    .sort((a, b) => (a.date + (a.start || a.doors || '99')).localeCompare(b.date + (b.start || b.doors || '99')));
  return { v: VERSION, updated: new Date().toISOString(), today, status, events };
}

const sleep = ms => new Promise(r => setTimeout(r, ms));
// Ajastettu päivitys: hae tapahtumat, täydennä genret MusicBrainzista (enintään BUDGET uutta artistia / ajo), tallenna KV:hen
export async function refresh(env, ctx, budget = 2, group = 'all') { // Workers free: max 50 alipyyntöä / ajo; erä a tai b, Wikidata 3×budget (genret pääosin GitHub Actionsista)
  const fresh = await collect(ctx, false, group, env);
  const today = fresh.today;
  // edellinen tallennettu kokonaisuus: toisen erän tapahtumat ja epäonnistuneiden lähteiden vanhat tapahtumat säilyvät
  let prev = null;
  if (env.NYT) { try { prev = JSON.parse(await env.NYT.get('events') || 'null'); } catch { prev = null; } }
  const ids = new Set(SOURCES.filter(src => inGroup(src, group)).map(src => src.id));
  const srcOf = e => (String(e.id).split(':')[0]);
  const status = Object.assign({}, (prev && prev.status) || {}, fresh.status);
  const keepOld = new Set(SOURCES.map(x => x.id).filter(id => !ids.has(id) || typeof fresh.status[id] !== 'number'));
  for (const id of keepOld) if (ids.has(id) && prev && prev.status && typeof prev.status[id] === 'number') status[id] = prev.status[id] + ' (vanha: ' + fresh.status[id] + ')';
  const old = ((prev && prev.events) || []).filter(e => keepOld.has(srcOf(e)) && e.date >= today);
  const data = { v: VERSION, updated: new Date().toISOString(), today, status, group,
    events: dedupeGames(old.concat(fresh.events)).sort((a, b) => (a.date + (a.start || a.doors || '99')).localeCompare(b.date + (b.start || b.doors || '99'))) };
  let gmap = {};
  if (env.NYT) { try { gmap = JSON.parse(await env.NYT.get('genres') || '{}'); } catch { gmap = {}; } }
  // GitHub Actionsin MusicBrainz-haun tulokset (nyt-data/genres.json) ovat ensisijaisia
  let fromFile = 0;
  if (env.ASSETS) { try { const r = await env.ASSETS.fetch('https://assets.local/nyt-data/genres.json'); if (r.ok) { const fm = await r.json(); for (const [k, v] of Object.entries(fm)) if (v && v.g && !(gmap[k] && gmap[k].g)) { gmap[k] = v; fromFile++; } } } catch {} }
  const now = Date.now(); let used = 0, changed = false; const log = ['tiedostosta ' + fromFile];
  const keys = [...new Set(data.events.map(artistKey).filter(Boolean))];
  for (const k of keys) {
    const hit = gmap[k];
    if (hit && (hit.g || now - hit.t < 14 * 864e5)) continue;
    if (used >= budget) break;
    used++;
    let g = null;
    try { g = await wdGenre(k, MB_UA); } catch (e) { log.push(k + ' ! ' + e.message); break; }
    gmap[k] = { g, t: now, s: 'wd' }; changed = true; log.push(k + '=' + g + '(wd)');
    await sleep(300);
  }
  for (const e of data.events) { const k = artistKey(e); if (k && gmap[k] && gmap[k].g && e.kind === 'Keikka') e.genre = gmap[k].g; }
  data.genres = { log, known: keys.filter(k => gmap[k] && gmap[k].g).length, checked: keys.filter(k => gmap[k]).length, artists: keys.length };
  if (env.NYT) {
    if (changed) await env.NYT.put('genres', JSON.stringify(gmap));
    if (data.events.length) await env.NYT.put('events', JSON.stringify(data));
  }
  return data;
}

const escH = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const hkiOffset = date => { try { const m = /GMT([+-]\d+)/.exec(new Intl.DateTimeFormat('en', { timeZone: 'Europe/Helsinki', timeZoneName: 'shortOffset' }).format(new Date(date + 'T12:00:00Z'))); const h = m ? +m[1] : 2; return (h < 0 ? '-' : '+') + String(Math.abs(h)).padStart(2, '0') + ':00'; } catch { return '+02:00'; } };
const KIND_FI = { Keikka: 'Keikka', Klubi: 'Klubi-ilta', Teatteri: 'Teatteri', Urheilu: 'Urheilu' };
let SRC_BY_NAME_ = null;
const SRC_BY_NAME = { get: n => (SRC_BY_NAME_ ||= new Map(SOURCES.map(s => [s.name, s]))).get(n) };
const KIND_EN = { Keikka: 'Gig', Klubi: 'Club night', Teatteri: 'Theatre', Urheilu: 'Sports' };
export function jsonLd(events, lang = 'fi') {
  const td = todayHelsinki(), lim = shiftDays(td, 14);
  const TYPE = { Keikka: 'MusicEvent', Klubi: 'MusicEvent', Teatteri: 'TheaterEvent', Urheilu: 'SportsEvent' };
  const list = (events || []).filter(e => e.date >= td && e.date <= lim && e.title && e.url).slice(0, 150).map(e => {
    const o = { '@type': TYPE[e.kind] || 'Event', name: e.title, startDate: e.start ? `${e.date}T${e.start}:00${hkiOffset(e.date)}` : e.date,
      eventStatus: 'https://schema.org/EventScheduled', eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode', url: e.url,
      location: { '@type': 'Place', name: e.venue || e.place, address: { '@type': 'PostalAddress', ...(e.addr ? { streetAddress: e.addr } : {}), addressLocality: 'Tampere', addressCountry: 'FI' } } };
    // Google suosittelee: kuva, kuvaus, esiintyjä, järjestäjä, päättymispäivä (Search Console 25.11.). Tapahtumakuvia ei kopioida, joten kuvana sivuston oma kuva.
    const plc = e.venue || e.place || '', src = SRC_BY_NAME.get(e.source);
    o.endDate = e.date;
    o.image = ['https://mansessa.fi/img/og-2025.jpg'];
    const dm = e.date.split('-').reverse().map(Number).join('.');
    o.description = lang === 'en'
      ? `${KIND_EN[e.kind] || 'Event'}: ${e.title}${plc ? ' – ' + plc : ''}, Tampere, ${dm}${e.start ? ' at ' + e.start : ''}.`
      : `${KIND_FI[e.kind] || 'Tapahtuma'}: ${e.title}${plc ? ' – ' + plc : ''}, Tampere ${dm}${e.start ? ' klo ' + e.start.replace(':', '.') : ''}.`;
    o.organizer = { '@type': 'Organization', name: e.source || plc, ...(src ? { url: src.site } : {}) };
    // esiintyjä kaikille (Search Console 25.11.: myös muut kuin keikat); esiintyjiä ei eritellä, joten nimenä tapahtuman nimi
    o.performer = { '@type': o['@type'] === 'SportsEvent' ? 'SportsTeam' : 'PerformingGroup', name: e.title };
    // offers aina (Search Console 25.11.: Missing field 'offers'); hinta vain, jos tiedossa
    o.offers = { '@type': 'Offer', url: e.url, availability: e.soldout ? 'https://schema.org/SoldOut' : 'https://schema.org/InStock',
      ...(e.price != null || e.free ? { price: e.free ? 0 : e.price, priceCurrency: 'EUR' } : {}) };
    return o;
  });
  return '<script type="application/ld+json">' + JSON.stringify({ '@context': 'https://schema.org', '@graph': list }).replace(/</g, '\\u003c') + '</script>';
}
// Hakukoneille: tulevat tapahtumat tavallisena HTML-listana (30.11.2026: Google jätti /nyt/en/ indeksoimatta, kun lista syntyy vasta selaimessa).
// Selain poistaa listan heti, ja sivun oma JavaScript näyttää saman sisällön.
const WD_FI = ['su', 'ma', 'ti', 'ke', 'to', 'pe', 'la'], WD_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export function staticList(events, lang = 'fi') {
  const en = lang === 'en', td = todayHelsinki();
  const list = (events || []).filter(e => e.date >= td && e.title).sort((a, b) => (a.date + (a.start || '')).localeCompare(b.date + (b.start || ''))).slice(0, 60);
  if (!list.length) return '';
  const li = list.map(e => {
    const [y, m, d] = e.date.split('-').map(Number), wd = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    const when = `${(en ? WD_EN : WD_FI)[wd]} ${d}.${m}.${e.start ? (en ? ' ' + e.start : ' klo ' + e.start.replace(':', '.')) : ''}`;
    const kind = (en ? KIND_EN : KIND_FI)[e.kind] || (en ? 'Event' : 'Tapahtuma');
    const name = e.url ? `<a href="${escH(e.url)}">${escH(e.title)}</a>` : escH(e.title);
    return `<li>${when} – ${name} (${kind.toLowerCase()}, ${escH(e.venue || e.place || '')})</li>`;
  }).join('');
  const h = en ? 'Upcoming gigs and events in Tampere' : 'Tulevat keikat ja tapahtumat Tampereella';
  return `<section id="seolist" lang="${en ? 'en' : 'fi'}"><h2>${h}</h2><ul>${li}</ul></section><script>document.getElementById('seolist').remove()</script>`;
}
// Manse Nytin oma Tietoa ja yhteystiedot -sivu (Lasse 24.11.: ei historiasivun Tietoa-näkymää)
function aboutPage(lang) {
  const en = lang === 'en';
  const seen = new Set(), venues = SOURCES.filter(x => !seen.has(x.name) && seen.add(x.name)).sort((a, b) => a.name.localeCompare(b.name, en ? 'en' : 'fi'));
  const list = venues.map(x => `<li><a href="${escH(x.site + (x.path && x.path !== '/' && !/admin-ajax|wp-json|\/event\//.test(x.path) ? x.path : '/'))}" rel="noopener">${escH(x.name)}</a></li>`).join('');
  const T = en ? {
    back: '← Back to events', backH: '/nyt/en/', h1: 'About Manse Nyt',
    lede: 'Manse Nyt gathers gigs, club nights, theatre and sports events in Tampere on a single page, so you can see at a glance what is happening in the city today and in the coming days.',
    h2a: 'How the information is gathered',
    pa: 'Events are collected once a night from the venues\' own public programme pages. Only basic details are shown: the event name, date and time, venue and price where available. Descriptions and images are not copied; each event links to the venue\'s own page, where you will find tickets and further details. Always check times and availability there.',
    pb: 'Music genres are indicative. They come from the open MusicBrainz and Wikidata databases or are inferred from the venue\'s own description.',
    h2b: 'Venues', pc: `Information comes from the websites of these ${venues.length} venues:`,
    h2c: 'Contact', pd: 'Spotted a mistake, missing a venue, or interested in working together? Get in touch: <a href="mailto:lasse33500@gmail.com">lasse33500@gmail.com</a>.',
    pe: 'If you represent a venue and do not want your events listed, let us know and we will remove them.',
    h2d: 'Mansessa', pf: 'Manse Nyt is part of the Mansessa site. Its other half is <a href="/?lang=en">Tampere Builds</a>, a history map of Tampere. Both are independent hobby projects, not official services of the venues or the city.',
    foot: 'Mansessa · <a href="/nyt/en/">Manse Nyt</a> · <a href="/?lang=en">Tampere Builds – history map</a>'
  } : {
    back: '← Takaisin tapahtumiin', backH: '/nyt/', h1: 'Tietoa Manse Nytistä',
    lede: 'Manse Nyt kokoaa Tampereen keikat, klubi-illat, teatteriesitykset ja urheilutapahtumat yhdelle sivulle, jotta näet yhdellä silmäyksellä, mitä kaupungissa tapahtuu tänään ja tulevina päivinä.',
    h2a: 'Miten tiedot kootaan',
    pa: 'Tapahtumat haetaan kerran yössä tapahtumapaikkojen omilta, julkisilta ohjelmasivuilta. Sivulla näytetään vain perustiedot: tapahtuman nimi, päivä ja kellonaika, paikka ja mahdollinen hinta. Esittelytekstejä ja kuvia ei kopioida, vaan jokaisesta tapahtumasta on linkki paikan omalle sivulle, josta saat liput ja lisätiedot. Tarkista ajat ja saatavuus aina sieltä.',
    pb: 'Musiikkityylit (genret) ovat suuntaa antavia. Ne haetaan avoimista MusicBrainz- ja Wikidata-tietokannoista tai päätellään tapahtumapaikan omasta esittelystä.',
    h2b: 'Tapahtumapaikat', pc: `Tiedot tulevat näiden ${venues.length} paikan sivuilta:`,
    h2c: 'Yhteystiedot', pd: 'Huomasitko virheen, puuttuuko listalta jokin paikka tai haluatko tehdä yhteistyötä? Ota yhteyttä: <a href="mailto:lasse33500@gmail.com">lasse33500@gmail.com</a>.',
    pe: 'Jos edustat tapahtumapaikkaa etkä halua tapahtumianne listalle, kerro siitä, niin poistamme ne.',
    h2d: 'Mansessa', pf: 'Manse Nyt on osa Mansessa-sivustoa. Sen toinen puoli on <a href="/">Tampere rakentuu</a>, Tampereen historiakartta. Molemmat ovat itsenäisiä harrastusprojekteja, eivät tapahtumapaikkojen tai kaupungin virallisia palveluja.',
    foot: 'Mansessa · <a href="/nyt/">Manse Nyt</a> · <a href="/">Tampere rakentuu – historiakartta</a>'
  };
  return (en ? ABOUT_HEAD_EN : ABOUT_HEAD) + `<main class="about">
  <p class="back"><a href="${T.backH}">${T.back}</a></p>
  <h1>${T.h1}</h1>
  <p class="lede">${T.lede}</p>
  <h2>${T.h2a}</h2>
  <p>${T.pa}</p>
  <p>${T.pb}</p>
  <h2>${T.h2b}</h2>
  <p>${T.pc}</p>
  <ul class="venues">${list}</ul>
  <h2>${T.h2c}</h2>
  <p>${T.pd}</p>
  <p>${T.pe}</p>
  <h2>${T.h2d}</h2>
  <p>${T.pf}</p>
  <footer><p>${T.foot}</p></footer>
</main>
<style>.about{max-width:720px}.about h2{font-size:20px;margin:28px 0 8px}.about p{line-height:1.6}.about .back{margin:0 0 6px;font-size:14px}.about .back a,.about a{color:var(--brick)}.venues{columns:2;gap:24px;padding-left:18px;line-height:1.8}@media(max-width:600px){.venues{columns:1}}</style>
</body></html>`;
}
let SEO = null;
let SEOTXT = null;
async function seoPage(env, url, key) {
  if (!SEO) { try { const r = await env.ASSETS.fetch(new Request(url.origin + '/data/seo.json')); SEO = r.ok ? await r.json() : {}; } catch { SEO = {}; } }
  const m = SEO[key]; if (!m) return null;
  const r = await env.ASSETS.fetch(new Request(url.origin + '/index.html')); if (!r.ok) return null;
  let h = await r.text();
  const can = `https://mansessa.fi/${key}`, t = escH(m.t), d = escH(m.d || '');
  h = h.replace(/<title>[^<]*<\/title>/, `<title>${t}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${d}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${can}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${t}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${d}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${can}`)
    .replace(/<link rel="alternate" hreflang="[^"]*" href="[^"]*">\s*/g, '')
    .replace('<head>', `<head><script>if(!location.hash)history.replaceState(null,'','/#${key}'+location.search)</script>`);
  // Sama teksti kuin sovelluksen sivupaneelissa (tarina/esittely) suoraan HTML:ään hakukoneita varten; selain poistaa sen heti,
  // ja sovellus näyttää saman sisällön paneelissa. data/seo_text.json tekee tools/seo_index.py (29.11.2026).
  if (SEOTXT === null) { try { const r2 = await env.ASSETS.fetch(new Request(url.origin + '/data/seo_text.json')); SEOTXT = r2.ok ? await r2.json() : {}; } catch { SEOTXT = {}; } }
  const body = SEOTXT[key];
  if (body && h.includes('</body>')) h = h.replace('</body>', `<article id="seotext" lang="fi">${body}</article><script>document.getElementById('seotext').remove()</script></body>`);
  return new Response(h, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
}

export default {
  async scheduled(event, env, ctx) { ctx.waitUntil(refresh(env, ctx, 2, /^0 1 /.test(event.cron || '') ? 'b' : 'a')); },
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (p === '/nyt') return Response.redirect(url.origin + '/nyt/' + url.search, 301);
    if (p === '/nyt/en' || p === '/nyt/en/about') return Response.redirect(url.origin + p + '/', 301);
    if (p === '/nyt/en/about/') return new Response(aboutPage('en'), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
    if (p === '/nyt/en/') {
      let html = PAGE_EN;
      try { if (env.NYT) { const d = JSON.parse(await env.NYT.get('events') || 'null'); if (d) html = PAGE_EN.replace('</head>', jsonLd(d.events, 'en') + '\n</head>').replace('</body>', staticList(d.events, 'en') + '</body>'); } } catch {}
      return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=600' } });
    }
    if (p === '/nyt/tietoa') return Response.redirect(url.origin + '/nyt/tietoa/', 301);
    if (p === '/nyt/tietoa/') return new Response(aboutPage(), { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
    if (p === '/nyt/') {
      // hakukoneille: tulevat tapahtumat schema.org-muodossa (JSON-LD), jotta ne voivat näkyä Googlen tapahtumahauissa
      let html = PAGE;
      try { if (env.NYT) { const d = JSON.parse(await env.NYT.get('events') || 'null'); if (d) html = PAGE.replace('<!--JSONLD-->', jsonLd(d.events)).replace('</body>', staticList(d.events) + '</body>'); } } catch {}
      return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'public, max-age=600' } });
    }
    if (p === '/nyt/api/probe') { // kehitystyökalu: näyttää tunnetun lähdesivun rakenteen (ei avoin välityspalvelin)
      const PROBE = { glivelab: 'https://glivelab.fi/tampere/', nokia: 'https://nokiaarena.fi/tapahtumat/', nokiaen: 'https://nokiaarena.fi/en/events/', tampteretalo: 'https://www.tampere-talo.fi/tapahtumakalenteri/' };
      const u = PROBE[url.searchParams.get('src')]; if (!u) return new Response('?src=' + Object.keys(PROBE).join('|'), { status: 400 });
      let r, h; try { r = await fetch(u, { headers: { 'User-Agent': UA, 'Accept': 'text/html' }, redirect: 'follow' }); h = await r.text(); } catch (e) { return new Response(JSON.stringify({ error: String(e && e.stack || e) }), { headers: { 'Content-Type': 'application/json' } }); }
      h = h.replace(/<(script|style|svg|noscript)[\s\S]*?<\/\1>/gi, '').replace(/<(img|source|link|meta|path)\b[^>]*>/gi, '').replace(/\s(?!class=|href=)[\w:-]+=("[^"]*"|'[^']*')/g, '').replace(/\s+/g, ' ');
      const from = +(url.searchParams.get('from') || 0);
      return new Response(JSON.stringify({ status: r.status, length: h.length, html: h.slice(from, from + 30000) }), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
    }
    if (p === '/nyt/api/tapahtumat.json') {
      const debug = url.searchParams.has('debug');
      if (debug) return new Response(JSON.stringify(await collect(ctx, true, 'all', env), null, 1), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
      if (url.searchParams.has('raw')) { // kehitystyökalu: tapahtumapaikan sivun HTML-lähde (vain sallitut paikat), skriptit ja rajapintaosoitteet näkyviin
        let u; try { u = new URL(url.searchParams.get('raw')); } catch { return new Response('bad url', { status: 400 }); }
        if (!/(^|\.)komediateatteri\.fi$|(^|\.)ttt-teatteri\.fi$|(^|\.)tampereenteatteri\.fi$|(^|\.)vastavirta\.net$|(^|\.)paappa\.fi$|(^|\.)tanssiteatterimd\.fi$|(^|\.)oconnells\.fi$|(^|\.)bistrovilja\.fi$|(^|\.)johnscotts\.se$/.test(u.hostname)) return new Response('host not allowed', { status: 403 });
        const PRESET = { tt: 'action=tt_fetch_calendar_events&params=' + encodeURIComponent(JSON.stringify({ date: url.searchParams.get('d') || '', stage: '', genre: '', page: +(url.searchParams.get('p') || 1), show_id: 0 })), ttd: 'action=tt_get_date_today', ttt: 'action=esityskalenterifiltteri&eventdate=noselecteddate&includecategory%5B%5D=25&includevenue%5B%5D=42&paged=' + (url.searchParams.get('p') || 1) };
        const pb = PRESET[url.searchParams.get('preset')] || null; const r = await fetch(u.href, pb ? { method: 'POST', body: pb, headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' } } : { headers: { 'User-Agent': UA } }); const t = await r.text();
        const ref = [...new Set([...t.matchAll(/(?:src|href|data-[\w-]+|url)\s*[=:]\s*["']([^"']*(?:ajax|api|json|\.js|lippu|eventim|tiketti|ohjelmisto)[^"']*)["']/gi)].map(m => m[1]))];
        return new Response('HTTP ' + r.status + '\n\nREFS:\n' + ref.join('\n') + '\n\nHTML:\n' + (() => { let h = url.searchParams.has('keep') ? t : t.replace(/<(svg|style|script|head|noscript)[\s\S]*?<\/\1>/gi, '').replace(/\s(?:style|srcset|sizes)="[^"]*"/gi, ''); const q = url.searchParams.get('q'); if (q) { const i = h.indexOf(q); h = i < 0 ? 'q not found' : h.slice(Math.max(0, i - 3000), i + 3000); } return h.slice(0, 60000); })(), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } });
      }
      if (url.searchParams.has('wd')) { const dbg = {}; let g = null, err = null; try { g = await wdGenre(url.searchParams.get('wd'), MB_UA, dbg); } catch (e) { err = e.message; } return new Response(JSON.stringify({ g, err, dbg }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }); }
      if (url.searchParams.has('refresh') && env.NYT) { const d = await refresh(env, ctx, 2, url.searchParams.get('g') || 'all'); return new Response(JSON.stringify({ v: d.v, status: d.status, genres: d.genres }), { headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }); }
      if (env.NYT) { const stored = await env.NYT.get('events'); if (stored) { const d = JSON.parse(stored); const td = todayHelsinki(); d.today = td; d.events = d.events.filter(e => e.date >= td); return new Response(JSON.stringify(d), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=600', 'Access-Control-Allow-Origin': '*' } }); } }
      const cache = caches.default, key = new Request(url.origin + p);
      let res = await cache.match(key);
      if (!res) {
        const data = await collect(ctx, false, 'all', env);
        res = new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=1800', 'Access-Control-Allow-Origin': '*' } });
        if (Object.values(data.status).every(v => typeof v === 'number')) ctx.waitUntil(cache.put(key, res.clone()));
      }
      return res;
    }
    // hakukoneosoitteet historiasivulle: /kaleva, /henkilo-…, /teema-… → index.html omalla otsikolla ja kuvauksella (data/seo.json)
    const sm = /^\/([a-z0-9][a-z0-9-]{1,80})\/?$/.exec(p);
    if (sm && env.ASSETS && request.method === 'GET') {
      const r = await seoPage(env, url, sm[1]);
      if (r) return r;
    }
    // kaikki muu: historiasivuston staattiset tiedostot
    if (env.ASSETS) return env.ASSETS.fetch(request);
    return new Response('Not found', { status: 404 });
  },
};
