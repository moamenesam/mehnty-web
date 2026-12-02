import './style.css';
import { PAYLOAD, SECTIONS, TITLES, ROLES } from './screens';

type Lang = 'en' | 'ar';
type Role = 'c' | 't' | 'a';

const LSK = 'mw.lang';
const root = document.getElementById('root') as HTMLElement;

const qs = new URLSearchParams(location.search);
const st = {
  lang: ((qs.get('lang') as Lang) || (localStorage.getItem(LSK) as Lang) || 'en') as Lang,
  role: null as Role | null,
  id: '',
  zoom: 'fit' as 'fit' | '100',
};

const cache: Record<string, any> = {};

/* ---------- helpers ---------- */

function T(en: string, ar: string) {
  return st.lang === 'ar' ? ar : en;
}

function title(role: Role, id: string) {
  const t = TITLES[role] && TITLES[role][id];
  if (!t) return id;
  return st.lang === 'ar' ? t.ar : t.en;
}

function idsOf(role: Role): string[] {
  const out: string[] = [];
  (SECTIONS[role] || []).forEach((s) => s.ids.forEach((i) => out.push(i)));
  return out;
}

function roleInfo(k: Role) {
  return ROLES.filter((r) => r.k === k)[0] || ROLES[0];
}

function roleName(k: Role) {
  const r = roleInfo(k);
  return st.lang === 'ar' ? r.ar : r.en;
}

function roleDesc(k: Role) {
  const r = roleInfo(k);
  return st.lang === 'ar' ? r.dar : r.den;
}

function go(role: Role, id: string) {
  location.hash = '#/' + role + '/' + id;
}

function node(html: string) {
  const d = document.createElement('div');
  d.innerHTML = html.trim();
  return d.firstElementChild as HTMLElement;
}

/* ---------- payload ---------- */

async function getActor(k: Role) {
  if (cache[k]) return cache[k];
  const b64 = PAYLOAD[k].b64;
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  const DS = (window as any).DecompressionStream;
  if (!DS) throw new Error('no DecompressionStream');
  const stream = new Blob([bytes]).stream().pipeThrough(new DS('gzip'));
  const text = await new Response(stream).text();
  cache[k] = JSON.parse(text);
  return cache[k];
}

/* ---------- chrome pieces ---------- */

function brandMarkup() {
  return `<a class="mw-brand" href="#/">
    <span class="mw-mark">M</span>
    <span class="mw-brand-txt"><b>Mehnty</b><i>${T('Home services', 'خدمات منزلية')}</i></span>
  </a>`;
}

function langButton() {
  return `<button class="mw-lang" type="button" data-act="lang" aria-label="${T('Switch to Arabic', 'التبديل إلى الإنجليزية')}">
    <span class="${st.lang === 'en' ? 'on' : ''}">EN</span><span class="${st.lang === 'ar' ? 'on' : ''}">ع</span>
  </button>`;
}

function indexMarkup(role: Role, current: string) {
  let h = '';
  (SECTIONS[role] || []).forEach((sec, si) => {
    h += `<div class="mw-sec"><span>${st.lang === 'ar' ? sec.ar : sec.en}</span><em>${sec.ids.length}</em></div>`;
    sec.ids.forEach((id) => {
      const on = id === current ? ' on' : '';
      h += `<button class="mw-item${on}" type="button" data-go="${id}">
        <span class="mw-num">${id}</span><span class="mw-t">${title(role, id)}</span>
      </button>`;
    });
    if (si === SECTIONS[role].length - 1) h += '';
  });
  return h;
}

/* ---------- landing ---------- */

const ICONS: Record<string, string> = {
  c: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-5h5v5"/></svg>',
  t: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a3.6 3.6 0 0 1 4.9 4.9l-8.8 8.8-4.9-4.9 8.8-8.8Z"/><path d="M6.9 17.1 4 20"/></svg>',
  a: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="currentColor" stroke="none"/><circle cx="15" cy="12" r="2" fill="currentColor" stroke="none"/><circle cx="8" cy="18" r="2" fill="currentColor" stroke="none"/></svg>',
};

function landing() {
  st.role = null;
  const cards = ROLES.map((r) => {
    const k = r.k as Role;
    const n = idsOf(k).length;
    return `<a class="mw-role" href="#/${k}/${r.start}">
      <span class="mw-role-ic">${ICONS[k]}</span>
      <span class="mw-role-txt">
        <b>${st.lang === 'ar' ? r.ar : r.en}</b>
        <i>${st.lang === 'ar' ? r.dar : r.den}</i>
      </span>
      <span class="mw-role-meta">${n} ${T('screens', 'شاشة')}</span>
      <span class="mw-role-arrow" aria-hidden="true">${st.lang === 'ar' ? '←' : '→'}</span>
    </a>`;
  }).join('');

  root.innerHTML = `
  <div class="mw-land">
    <div class="mw-land-glow"></div>
    <header class="mw-land-head">
      ${brandMarkup()}
      ${langButton()}
    </header>
    <main class="mw-land-main">
      <p class="mw-kicker">${T('App walkthrough', 'جولة في التطبيق')}</p>
      <h1>${T('Sign in to Mehnty', 'تسجيل الدخول إلى مهنتي')}</h1>
      <p class="mw-sub">${T(
        'Every screen of the Mehnty app, exactly as built. Pick who is signing in to walk through that journey from its own sign-in screen.',
        'كل شاشات تطبيق مهنتي كما هي بالضبط. اختر نوع الحساب لتبدأ رحلته من شاشة تسجيل الدخول الخاصة به.'
      )}</p>
      <div class="mw-roles">${cards}</div>
      <p class="mw-note">${T(
        'Design prototype with sample data. No live accounts, payments or bookings.',
        'نموذج تصميمي ببيانات تجريبية. لا حسابات حقيقية ولا مدفوعات ولا حجوزات.'
      )}</p>
    </main>
    <footer class="mw-land-foot">
      <span>${T('Mehnty', 'مهنتي')} · ${T('customer, technician and admin', 'العميل والفني والإدارة')}</span>
      <span>170 ${T('screens', 'شاشة')} · EN / AR</span>
    </footer>
  </div>`;
}

/* ---------- app view ---------- */

function app() {
  const role = st.role as Role;
  const ids = idsOf(role);
  const pos = ids.indexOf(st.id);

  root.innerHTML = `
  <div class="mw-app">
    <aside class="mw-rail">
      <div class="mw-rail-top">
        ${brandMarkup()}
        <div class="mw-switch">
          ${ROLES.map(
            (r) =>
              `<a class="mw-sw${r.k === role ? ' on' : ''}" href="#/${r.k}/${r.start}">${
                st.lang === 'ar' ? r.ar : r.en
              }</a>`
          ).join('')}
        </div>
        ${langButton()}
      </div>
      <nav class="mw-index" aria-label="${T('Screens', 'الشاشات')}">${indexMarkup(role, st.id)}</nav>
      <div class="mw-rail-foot"><a href="#/">${T('Back to sign-in', 'رجوع لتسجيل الدخول')}</a></div>
    </aside>

    <main class="mw-main">
      <div class="mw-bar">
        <button class="mw-burger" type="button" data-act="drawer" aria-label="${T('Screens', 'الشاشات')}">
          <span></span><span></span><span></span>
        </button>
        <div class="mw-crumb">
          <span>${roleName(role)}</span>
          <b>${title(role, st.id)}</b>
        </div>
        <div class="mw-bar-right">
          <button class="mw-zoom" type="button" data-act="zoom">${st.zoom === 'fit' ? T('Fit', 'ملء') : '100%'}</button>
          ${langButton()}
        </div>
      </div>

      <div class="mw-stage">
        <div class="mw-framebox"><div class="mw-frame" id="mw-frame"></div>
          <div class="mw-loading" id="mw-loading"><span class="mw-spin"></span>${T('Loading screens', 'جارٍ تحميل الشاشات')}</div></div>
      </div>

      <div class="mw-foot">
        <button class="mw-nav" type="button" data-act="prev" ${pos <= 0 ? 'disabled' : ''} aria-label="${T('Previous screen', 'الشاشة السابقة')}">${st.lang === 'ar' ? '→' : '←'}</button>
        <div class="mw-pos"><b>${st.id}</b><span>${pos + 1} / ${ids.length}</span><i>${title(role, st.id)}</i></div>
        <button class="mw-nav" type="button" data-act="next" ${pos >= ids.length - 1 ? 'disabled' : ''} aria-label="${T('Next screen', 'الشاشة التالية')}">${st.lang === 'ar' ? '←' : '→'}</button>
      </div>
    </main>

    <div class="mw-drawer" id="mw-drawer">
      <div class="mw-drawer-head">
        <b>${T('Screens', 'الشاشات')}</b>
        <button class="mw-x" type="button" data-act="drawer" aria-label="${T('Close', 'إغلاق')}">✕</button>
      </div>
      <nav class="mw-index">${indexMarkup(role, st.id)}</nav>
    </div>
    <div class="mw-scrim" data-act="drawer"></div>
  </div>`;

  ['.mw-rail', '.mw-drawer'].forEach((sel) => {
    const box = root.querySelector(sel) as HTMLElement | null;
    if (!box) return;
    const cur = box.querySelector('.mw-item.on') as HTMLElement | null;
    const list = box.querySelector('.mw-index') as HTMLElement | null;
    if (cur && list) {
      list.scrollTop = Math.max(0, cur.offsetTop - list.clientHeight / 2 + cur.clientHeight / 2);
    }
  });
}

/* ---------- paint screen ---------- */

function paint() {
  const role = st.role as Role;
  const a = cache[role];
  if (!a) return;
  let styleEl = document.getElementById('mw-actorcss') as HTMLStyleElement | null;
  if (!styleEl) {
    styleEl = document.createElement('style');
    styleEl.id = 'mw-actorcss';
    document.head.appendChild(styleEl);
  }
  if (styleEl.getAttribute('data-k') !== role) {
    styleEl.textContent = a.css;
    styleEl.setAttribute('data-k', role);
  }
  const frame = document.getElementById('mw-frame');
  if (!frame) return;
  const body = (a.screens[st.id] || {})[st.lang] || (a.screens[st.id] || {}).en || '';
  frame.innerHTML = body;
  const ld = document.getElementById('mw-loading');
  if (ld) ld.remove();
  frame.style.width = a.w + 'px';
  frame.style.height = a.h + 'px';
  frame.setAttribute('data-w', String(a.w));
  frame.setAttribute('data-h', String(a.h));
  fit();
}

function fit() {
  const stage = root.querySelector('.mw-stage') as HTMLElement | null;
  const box = root.querySelector('.mw-framebox') as HTMLElement | null;
  const frame = root.querySelector('.mw-frame') as HTMLElement | null;
  const role = st.role as Role;
  const a = role && cache[role];
  if (!stage || !box || !frame || !a) return;
  const pad = window.innerWidth < 760 ? 10 : 30;
  const availW = Math.max(80, stage.clientWidth - pad * 2);
  const availH = Math.max(80, stage.clientHeight - pad * 2);
  const s = st.zoom === '100' ? 1 : Math.min(availW / a.w, availH / a.h, 1);
  frame.style.transform = 'scale(' + s + ')';
  frame.style.transformOrigin = 'top left';
  box.style.width = Math.round(a.w * s) + 'px';
  box.style.height = Math.round(a.h * s) + 'px';
}

async function load(role: Role) {
  try {
    await getActor(role);
    if (st.role === role) paint();
  } catch (e) {
    const ld = document.getElementById('mw-loading');
    if (ld) {
      ld.innerHTML = T('Could not unpack the screen bundle in this browser.', 'تعذر فتح حزمة الشاشات في هذا المتصفح.');
    }
  }
}

/* ---------- navigation ---------- */

function step(d: number) {
  const role = st.role as Role;
  if (!role) return;
  const ids = idsOf(role);
  const i = ids.indexOf(st.id) + d;
  if (i < 0 || i >= ids.length) return;
  go(role, ids[i]);
}

function render() {
  document.documentElement.lang = st.lang;
  document.documentElement.dir = st.lang === 'ar' ? 'rtl' : 'ltr';
  const raw = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
  const parts = raw.split('/').filter(Boolean);
  const role = parts[0] as Role;
  if (!role || !PAYLOAD[role]) {
    landing();
    return;
  }
  st.role = role;
  const ids = idsOf(role);
  st.id = parts[1] && ids.indexOf(parts[1]) >= 0 ? parts[1] : ids[0];
  app();
  load(role);
}

/* ---------- events ---------- */

document.addEventListener('click', (ev) => {
  const el = (ev.target as HTMLElement).closest('[data-act],[data-go]') as HTMLElement | null;
  if (!el) return;
  const act = el.getAttribute('data-act');
  if (el.hasAttribute('data-go')) {
    ev.preventDefault();
    go(st.role as Role, el.getAttribute('data-go') as string);
    document.body.classList.remove('mw-open');
    return;
  }
  if (act === 'lang') {
    st.lang = st.lang === 'en' ? 'ar' : 'en';
    localStorage.setItem(LSK, st.lang);
    render();
  } else if (act === 'zoom') {
    st.zoom = st.zoom === 'fit' ? '100' : 'fit';
    render();
  } else if (act === 'prev') {
    step(-1);
  } else if (act === 'next') {
    step(1);
  } else if (act === 'drawer') {
    document.body.classList.toggle('mw-open');
  }
});

document.addEventListener('keydown', (ev) => {
  if ((ev.target as HTMLElement).tagName === 'INPUT') return;
  if (ev.key === 'ArrowRight' || ev.key === 'ArrowDown' || ev.key === 'PageDown') {
    if (st.role) {
      ev.preventDefault();
      step(1);
    }
  } else if (ev.key === 'ArrowLeft' || ev.key === 'ArrowUp' || ev.key === 'PageUp') {
    if (st.role) {
      ev.preventDefault();
      step(-1);
    }
  } else if (ev.key === 'Home' && st.role) {
    go(st.role, idsOf(st.role)[0]);
  } else if (ev.key === 'Escape') {
    document.body.classList.remove('mw-open');
  }
});

window.addEventListener('hashchange', render);
window.addEventListener('resize', fit);

render();
