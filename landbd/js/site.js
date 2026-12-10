/* ============================================================
   ভূমি সেতু | BhumiSetu — Core Application Script
   ============================================================ */

const state = {
  lang: localStorage.getItem('bhoomisetu-lang') || 'bn',
  city: 'dhaka',
  landFilter: 'all',
  rankTab: 'best',
  selectedPlot: null
};

/* ---------------- Utilities ---------------- */
const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
const toBnDigits = (s) => String(s).replace(/[0-9]/g, (d) => BN_DIGITS[+d]);
const toEnDigits = (s) => String(s).replace(/[০-৯]/g, (d) => String(BN_DIGITS.indexOf(d)));
function rsText(s) {
  if (state.lang !== 'en') return s;
  return toEnDigits(String(s).replace(/রা\.সি\./g, 'RS').replace(/চা\.সি\./g, 'CS'));
}
const L = (obj) => (obj ? (typeof obj === 'string' ? obj : (obj[state.lang] || obj.bn || obj.en)) : '');
const t = (key) => (state.lang === 'en' ? (EN[key] || '') : null);

function fmtPrice(n) {
  const s = n.toLocaleString('en-IN');
  return state.lang === 'bn' ? '৳' + toBnDigits(s) : 'BDT ' + s;
}
function fmtNum(n) {
  return state.lang === 'bn' ? toBnDigits(n.toLocaleString('en-IN')) : n.toLocaleString('en-IN');
}
function waLink(phone, msg) {
  const num = '88' + String(phone).replace(/[^0-9]/g, '');
  return `https://wa.me/${num}?text=${encodeURIComponent(msg)}`;
}
function cityById(id) { return CITIES.find((c) => c.id === id); }
function landsOfCity(id) { return LANDS.filter((l) => l.city === id); }
function el(html) { const d = document.createElement('div'); d.innerHTML = html.trim(); return d.firstElementChild; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }

const ICONS = {
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8 10a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9"/><path d="M16 3.1a4 4 0 0 1 0 7.8"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15M15 6v15"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.7 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6 0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.1 1.1-1.1 2.7s1.2 3.1 1.3 3.3c.2.2 2.2 3.4 5.4 4.7.8.3 1.4.5 1.8.7.8.2 1.5.2 2 .1.6-.1 1.8-.8 2.1-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3Z"/><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3a8.2 8.2 0 1 1 7.2 3.9Z"/></svg>'
};

/* ---------------- Toast ---------------- */
function toast(msg) {
  let elx = document.querySelector('.toast');
  if (!elx) {
    elx = el(`<div class="toast">${ICONS.check}<span></span></div>`);
    document.body.appendChild(elx);
  }
  elx.querySelector('span').textContent = msg;
  elx.classList.add('show');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(() => elx.classList.remove('show'), 4200);
}

/* ---------------- Header & Footer ---------------- */
function injectChrome() {
  const page = document.body.dataset.page || 'home';
  const navItems = [
    ['home', 'index.html', 'nav.home'],
    ['map', 'map.html', 'nav.map'],
    ['land', 'land.html', 'nav.land'],
    ['trade', 'buy-sell.html', 'nav.trade'],
    ['plots', 'plots.html', 'nav.plots'],
    ['companies', 'companies.html', 'nav.companies'],
    ['contact', 'contact.html', 'nav.contact']
  ];
  const navHtml = navItems.map(([id, href, key]) =>
    `<a href="${href}" class="${page === id ? 'active' : ''}" data-i18n="${key}">${EN[key] ? (state.lang === 'en' ? EN[key] : navBn(key)) : key}</a>`
  ).join('');

  const header = el(`
    <div>
      <div class="topbar">
        <div class="container topbar-inner">
          <div>
            <span class="topbar-item">${ICONS.phone}<span><span data-i18n="top.helpline">${state.lang === 'en' ? EN['top.helpline'] : 'হেল্পলাইন'}</span>: <b>${SITE.helpline}</b></span></span>
            <span class="topbar-item">${ICONS.mail}<span>${SITE.email}</span></span>
          </div>
          <div class="topbar-item" style="margin:0">
            <a href="contact.html" data-i18n="top.help">${state.lang === 'en' ? EN['top.help'] : 'সহায়তা কেন্দ্র'}</a>
            <button class="lang-btn" id="langToggle" type="button">
              ${ICONS.grid}<span id="langLabel">English</span>
            </button>
          </div>
        </div>
      </div>
      <header class="header" id="siteHeader">
        <div class="container header-inner">
          <a class="logo" href="index.html">
            <span class="logo-mark">
              <svg viewBox="0 0 32 32" fill="none">
                <rect x="3" y="3" width="26" height="26" rx="6" fill="rgba(255,255,255,.12)"/>
                <circle cx="16" cy="16" r="9" stroke="#fff" stroke-width="2"/>
                <circle cx="16" cy="16" r="3.2" fill="#00E676"/>
                <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </span>
            <span class="logo-text">
              <b data-i18n="brand.name">${state.lang === 'en' ? 'BhumiSetu' : 'ভূমি সেতু'}</b>
              <small>${state.lang === 'en' ? 'BHUMISETU BANGLADESH' : 'বাংলাদেশ লিমিটেড'}</small>
            </span>
          </a>
          <nav class="nav" id="mainNav">${navHtml}</nav>
          <a class="btn btn-primary header-cta" href="map.html" data-i18n="nav.cta">${state.lang === 'en' ? EN['nav.cta'] : 'ম্যাপে খুঁজুন'}</a>
          <button class="nav-toggle" id="navToggle" aria-label="Menu"><span></span><span></span><span></span></button>
        </div>
      </header>
    </div>
  `);
  document.body.prepend(header);

  const footer = el(`
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a class="logo" href="index.html" style="margin-bottom:18px">
              <span class="logo-mark">
                <svg viewBox="0 0 32 32" fill="none">
                  <rect x="3" y="3" width="26" height="26" rx="6" fill="rgba(255,255,255,.12)"/>
                  <circle cx="16" cy="16" r="9" stroke="#fff" stroke-width="2"/>
                  <circle cx="16" cy="16" r="3.2" fill="#00E676"/>
                  <path d="M16 4v4M16 24v4M4 16h4M24 16h4" stroke="#fff" stroke-width="2" stroke-linecap="round"/>
                </svg>
              </span>
              <span class="logo-text"><b data-i18n="brand.name">${state.lang === 'en' ? 'BhumiSetu' : 'ভূমি সেতু'}</b><small>${state.lang === 'en' ? 'BHUMISETU BANGLADESH' : 'বাংলাদেশ লিমিটেড'}</small></span>
            </a>
            <p data-i18n="footer.about">${state.lang === 'en' ? EN['footer.about'] : 'ভূমি সেতু বাংলাদেশ লিমিটেড দেশের সবচেয়ে নির্ভরযোগ্য ডিজিটাল জমি ও প্লট তথ্য প্ল্যাটফর্ম — ৬৪ জেলাজুড়ে যাচাইকৃত জমি মালিকদের সাথে ক্রেতা, ডেভেলপার ও বিনিয়োগকারীদের যুক্ত করছি।'}</p>
          </div>
          <div>
            <h4 data-i18n="footer.quick">${state.lang === 'en' ? EN['footer.quick'] : 'দ্রুত লিংক'}</h4>
            <ul class="footer-links">
              <li><a href="index.html" data-i18n="nav.home">${state.lang === 'en' ? 'Home' : 'হোম'}</a></li>
              <li><a href="map.html" data-i18n="nav.map">${state.lang === 'en' ? 'Map / City' : 'ম্যাপ / শহর'}</a></li>
              <li><a href="land.html" data-i18n="nav.land">${state.lang === 'en' ? 'Land' : 'জমি'}</a></li>
              <li><a href="buy-sell.html" data-i18n="nav.trade">${state.lang === 'en' ? 'Land Buy / Sell' : 'জমি কেনা-বেচা'}</a></li>
              <li><a href="plots.html" data-i18n="nav.plots">${state.lang === 'en' ? 'Plots' : 'প্লট'}</a></li>
              <li><a href="companies.html" data-i18n="nav.companies">${state.lang === 'en' ? 'Companies' : 'কোম্পানি'}</a></li>
            </ul>
          </div>
          <div>
            <h4 data-i18n="footer.services">${state.lang === 'en' ? EN['footer.services'] : 'আমাদের সেবা'}</h4>
            <ul class="footer-links">
              <li><a href="land.html" data-i18n="footer.s1">${state.lang === 'en' ? EN['footer.s1'] : 'জমি মালিক যাচাই'}</a></li>
              <li><a href="map.html" data-i18n="footer.s2">${state.lang === 'en' ? EN['footer.s2'] : 'আরএস / সিএস রেকর্ড পরীক্ষা'}</a></li>
              <li><a href="plots.html" data-i18n="footer.s3">${state.lang === 'en' ? EN['footer.s3'] : 'প্লট ম্যাপিং ও জরিপ'}</a></li>
              <li><a href="buy-sell.html" data-i18n="footer.s4">${state.lang === 'en' ? EN['footer.s4'] : 'কেনা-বেচা মধ্যস্থতা'}</a></li>
              <li><a href="companies.html" data-i18n="footer.s5">${state.lang === 'en' ? EN['footer.s5'] : 'কোম্পানি প্রপার্টি তালিকা'}</a></li>
            </ul>
          </div>
          <div>
            <h4 data-i18n="footer.contact">${state.lang === 'en' ? EN['footer.contact'] : 'যোগাযোগ'}</h4>
            <ul class="footer-contact">
              <li>${ICONS.pin}<span>${L(SITE.address)}</span></li>
              <li>${ICONS.phone}<span>${SITE.phone}<br>${SITE.helpline} (${state.lang === 'en' ? 'Helpline' : 'হেল্পলাইন'})</span></li>
              <li>${ICONS.mail}<span>${SITE.email}</span></li>
              <li>${ICONS.clock}<span>${L(SITE.hours)}</span></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${state.lang === 'bn' ? toBnDigits('2026') : '2026'} <b>${L(SITE.legal)}</b>. ${state.lang === 'en' ? EN['footer.rights'] : 'সর্বস্বত্ব সংরক্ষিত।'}</span>
          <span>${state.lang === 'en' ? EN['footer.made'] : 'নিরাপদ জমি লেনদেন নিশ্চিত করছি সারা বাংলাদেশে'}</span>
        </div>
      </div>
    </footer>
  `);
  document.body.appendChild(footer);

  // Back to top
  const btt = el(`<button class="back-top" id="backTop" aria-label="Top"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 7-7 7 7M12 19V5"/></svg></button>`);
  document.body.appendChild(btt);
}

function navBn(key) {
  const bn = {
    'nav.home': 'হোম', 'nav.map': 'ম্যাপ / শহর', 'nav.land': 'জমি', 'nav.trade': 'জমি কেনা-বেচা',
    'nav.plots': 'প্লট', 'nav.companies': 'কোম্পানি', 'nav.contact': 'যোগাযোগ'
  };
  return bn[key] || key;
}

/* ---------------- Language ---------------- */
function applyLang() {
  const html = document.documentElement;
  html.lang = state.lang === 'en' ? 'en' : 'bn';
  html.setAttribute('data-lang', state.lang);

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.dataset.i18n;
    if (!node.dataset.bnText) node.dataset.bnText = node.textContent.trim();
    const en = EN[key];
    if (state.lang === 'en' && en) node.textContent = en;
    else if (state.lang === 'bn') node.textContent = node.dataset.bnText;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    const key = node.dataset.i18nPlaceholder;
    if (!node.dataset.bnPh) node.dataset.bnPh = node.placeholder || '';
    if (state.lang === 'en' && EN[key]) node.placeholder = EN[key];
    else node.placeholder = node.dataset.bnPh;
  });

  const label = document.getElementById('langLabel');
  if (label) label.textContent = state.lang === 'bn' ? 'English' : 'বাংলা';

  localStorage.setItem('bhoomisetu-lang', state.lang);
  window.dispatchEvent(new CustomEvent('langchange'));
}

function initLang() {
  applyLang();
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#langToggle');
    if (!btn) return;
    state.lang = state.lang === 'bn' ? 'en' : 'bn';
    applyLang();
    rerenderPage();
  });
}

/* ---------------- Chrome behaviors ---------------- */
function initChrome() {
  const header = document.getElementById('siteHeader');
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const btt = document.getElementById('backTop');

  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.classList.toggle('open');
  });
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); toggle.classList.remove('open'); }
  });

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 10);
    btt.classList.toggle('show', window.scrollY > 500);
  }, { passive: true });

  btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Scroll reveal + counters (rootMargin-based so tall grids always reveal)
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        if (en.target.querySelector('[data-count]')) animateCounters(en.target);
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0, rootMargin: '0px 0px -60px 0px' });
  const observeAll = () => {
    document.querySelectorAll('.reveal').forEach((n) => io.observe(n));
    document.querySelectorAll('.hero-stats').forEach((n) => io.observe(n));
  };
  observeAll();
  window.__observeReveals = observeAll;
}

function animateCounters(root) {
  root.querySelectorAll('[data-count]').forEach((node) => {
    const target = parseInt(node.dataset.count, 10);
    const suffix = node.dataset.suffix || '';
    const dur = 1600;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min((now - start) / dur, 1);
      const val = Math.floor(target * (1 - Math.pow(1 - p, 3)));
      node.textContent = fmtNum(val) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

/* ---------------- Shared components ---------------- */
function statusBadge(status) {
  return status === 'sale'
    ? `<span class="badge badge-red"><span class="pill-dot"></span>${L(STATUS.sale)}</span>`
    : `<span class="badge badge-neon"><span class="pill-dot"></span>${L(STATUS.notsale)}</span>`;
}
function usageBadge(usage) {
  const cls = usage === 'commercial' ? 'badge-violet' : usage === 'industrial' ? 'badge-gold' : 'badge-green';
  return `<span class="badge ${cls}">${L(USAGE[usage])}</span>`;
}

const USAGE_IMG = {
  commercial: 'images/land-commercial.jpg',
  residential: 'images/land-residential.jpg',
  agricultural: 'images/land-agricultural.jpg',
  industrial: 'images/land-industrial.jpg'
};
const COMP_IMG = {
  navana: 'images/company-apartment.jpg',
  rupsha: 'images/company-housing.jpg',
  sheltech: 'images/city-skyline.jpg',
  padma: 'images/plot-office.jpg',
  meghna: 'images/company-housing.jpg',
  delta: 'images/company-apartment.jpg'
};

function landCard(land, theme) {
  const city = cityById(land.city);
  const statusCls = theme || (land.status === 'sale' ? 'status-sale' : 'status-notsale');
  const wa = waLink(land.phone, state.lang === 'en'
    ? `Hello, I found your land ${land.id} at ${L(land.area)} on BhumiSetu. I would like to talk about it.`
    : `আসসালামু আলাইকুম, ভূমি সেতুতে আপনার জমি ${land.id} (${L(land.area)}) দেখে যোগাযোগ করছি।`);
  return `
  <article class="land-card ${statusCls}">
    <div class="land-card-media">
      <img src="${USAGE_IMG[land.usage]}" alt="" loading="lazy">
      <div class="media-badges">${statusBadge(land.status)}${usageBadge(land.usage)}</div>
    </div>
    <div class="land-card-top">
      <div>
        <h3>${esc(L(land.area))}</h3>
        <div class="area">${ICONS.pin.replace('<svg', '<svg width="13" height="13" style="display:inline;vertical-align:-2px"')} ${esc(L(city))} · ${esc(land.rs)}</div>
      </div>
    </div>
    <div class="land-card-body">
      <div class="kv-row"><span class="k">${state.lang === 'en' ? 'Owner' : 'জমির মালিক'}</span><span class="v">${esc(L(land.owner))}</span></div>
      <div class="kv-row"><span class="k">${state.lang === 'en' ? 'CS / RS' : 'চা.সি. / রা.সি.'}</span><span class="v">${esc(rsText(land.cs))} / ${esc(rsText(land.rs))}</span></div>
      <div class="kv-row"><span class="k">${state.lang === 'en' ? 'Porcha' : 'পর্চা নং'}</span><span class="v">${esc(rsText(land.porcha))}</span></div>
      <div class="kv-row"><span class="k">${state.lang === 'en' ? 'Area' : 'জমির পরিমাণ'}</span><span class="v">${fmtNum(land.m2)} ${state.lang === 'en' ? 'sqm' : 'বর্গমিটার'}</span></div>
      <div class="kv-row"><span class="k">${state.lang === 'en' ? 'Usage' : 'ব্যবহারের ধরন'}</span><span class="v">${usageBadge(land.usage)}</span></div>
      <div class="kv-row"><span class="k">${state.lang === 'en' ? 'Tax / Papers' : 'খাজনা / কাগজ'}</span><span class="v">
        <span class="${land.taxPaid ? 'ok' : 'no'}">${land.taxPaid ? '✓' : '✗'} ${land.taxPaid ? (state.lang === 'en' ? 'Tax Paid' : 'খাজনা পরিশোধ') : (state.lang === 'en' ? 'Tax Due' : 'খাজনা বকেয়া')}</span> ·
        <span class="${land.paperOK ? 'ok' : 'no'}">${land.paperOK ? '✓' : '✗'} ${land.paperOK ? (state.lang === 'en' ? 'Updated' : 'হালনাগাদ') : (state.lang === 'en' ? 'Not Updated' : 'হালনাগাদ নয়')}</span>
      </span></div>
    </div>
    <div class="land-card-foot">
      <div class="price-tag"><small>${state.lang === 'en' ? 'Estimated Price' : 'আনুমানিক মূল্য'}</small>${fmtPrice(land.price)}</div>
      <div style="flex:1"></div>
      <a class="btn btn-sm ${land.status === 'sale' ? 'btn-red' : 'btn-neon'}" href="tel:${land.phone}">${ICONS.phone} ${state.lang === 'en' ? 'Call' : 'কল'}</a>
      <a class="btn btn-sm btn-whatsapp" href="${wa}" target="_blank" rel="noopener">${ICONS.whatsapp} WhatsApp</a>
    </div>
  </article>`;
}

/* ---------------- MAP PAGE ---------------- */
function renderMap() {
  renderCityNodes();
  renderCitySelect();
  selectCity(state.city, true);
  renderLandTable();
}

function renderCityNodes() {
  const wrap = document.getElementById('bdCities');
  if (!wrap) return;
  wrap.innerHTML = CITIES.map((c) => `
    <g class="city-node ${c.id === state.city ? 'active' : ''}" data-city="${c.id}" transform="translate(${c.x},${c.y})">
      <circle class="halo" r="19"></circle>
      <circle class="dot" r="8.5"></circle>
      <text class="cap" y="-20" text-anchor="middle">${esc(L(c))}</text>
    </g>`).join('');
  wrap.querySelectorAll('.city-node').forEach((n) => {
    n.addEventListener('click', () => selectCity(n.dataset.city));
  });
}

function renderCitySelect() {
  const sel = document.getElementById('citySelect');
  if (!sel) return;
  sel.innerHTML = CITIES.map((c) => `<option value="${c.id}" ${c.id === state.city ? 'selected' : ''}>${esc(L(c))}</option>`).join('');
  sel.onchange = () => selectCity(sel.value);
}

function plotFillClass(land) {
  if (land.usage === 'commercial') return 'f-commercial';
  return land.status === 'sale' ? 'f-sale' : 'f-notsale';
}

function plotPolygons(lands) {
  // deterministic irregular parcels on a board
  const cols = 3, rows = Math.ceil(lands.length / 3);
  const W = 660, H = 60 + rows * 128;
  const svg = [];
  svg.push(`<svg class="rs-grid" viewBox="0 0 ${W} ${H}" role="img">`);
  // river strip decoration
  svg.push(`<path d="M0 ${H - 26} Q ${W * .25} ${H - 52} ${W * .5} ${H - 26} T ${W} ${H - 30}" stroke="#BFE5D5" stroke-width="16" fill="none" opacity=".8"/>`);
  lands.forEach((land, i) => {
    const cx = (i % cols) * (W / cols) + 22;
    const cy = Math.floor(i / cols) * 128 + 22;
    const w = W / cols - 34, h = 102;
    const j = (i * 37) % 11 - 5; // deterministic jitter
    const j2 = (i * 53) % 13 - 6;
    const pts = [
      `${cx + j * 0.4},${cy + j2 * 0.3}`,
      `${cx + w + j2 * 0.5},${cy + j * 0.4}`,
      `${cx + w + j * 0.3},${cy + h + j2 * 0.35}`,
      `${cx - j2 * 0.35},${cy + h - j * 0.3}`
    ].join(' ');
    const sel = state.selectedPlot === land.id ? 'selected' : '';
    svg.push(`<polygon class="rs-cell ${plotFillClass(land)} ${sel}" data-id="${land.id}" points="${pts}"></polygon>`);
    svg.push(`<text class="rs-label" x="${cx + w / 2}" y="${cy + h / 2 - 4}">${esc(rsText(land.rs))}</text>`);
    svg.push(`<text class="rs-sublabel" x="${cx + w / 2}" y="${cy + h / 2 + 18}">${fmtNum(land.m2)} ${state.lang === 'en' ? 'sqm' : 'বর্গমি.'}</text>`);
  });
  svg.push('</svg>');
  return svg.join('');
}

function selectCity(id, initial) {
  const changed = state.city !== id;
  state.city = id;
  if (changed) state.selectedPlot = null;
  renderCityNodes();
  renderCitySelect();
  renderPlotBoard();
  renderLandTable();
  if (state.selectedPlot) showPlotDetail(state.selectedPlot);
  if (!initial && changed) {
    const city = cityById(id);
    toast(state.lang === 'en' ? `Showing lands of ${L(city)}` : `${L(city)} এলাকার জমি দেখানো হচ্ছে`);
  }
}

function renderPlotBoard() {
  const board = document.getElementById('plotBoard');
  if (!board) return;
  const city = cityById(state.city);
  const lands = landsOfCity(state.city);
  board.innerHTML = `
    <div class="plot-board">
      <div class="plot-board-head">
        <div>
          <h3>${state.lang === 'en' ? 'RS Section Plot Board —' : 'আরএস সেকশন প্লট বোর্ড —'} ${esc(L(city))}</h3>
          <div class="muted" style="font-size:13.5px">${state.lang === 'en' ? 'Click any block to see full land details' : 'বিস্তারিত জানতে যেকোনো ব্লকে ক্লিক করুন'}</div>
        </div>
        <div class="legend">
          <span class="legend-item"><span class="legend-swatch red"></span>${state.lang === 'en' ? EN['map.legend.sale'] : 'বিক্রির জন্য (লাল)'}</span>
          <span class="legend-item"><span class="legend-swatch neon"></span>${state.lang === 'en' ? EN['map.legend.notsale'] : 'বিক্রি নয় (নিয়ন সবুজ)'}</span>
          <span class="legend-item"><span class="legend-swatch violet"></span>${state.lang === 'en' ? EN['map.legend.commercial'] : 'বাণিজ্যিক প্লট (বেগুনি)'}</span>
        </div>
      </div>
      ${plotPolygons(lands)}
      <div id="plotDetail"><div class="notice-bar" style="margin-top:16px">${ICONS.doc}<span>${state.lang === 'en' ? EN['map.detail.hint'] : 'উপরের প্লট বোর্ড থেকে যেকোনো আরএস ব্লক নির্বাচন করুন — সেই জমির সম্পূর্ণ তথ্য এখানে দেখা যাবে।'}</span></div></div>
    </div>`;

  board.querySelectorAll('.rs-cell').forEach((cell) => {
    cell.addEventListener('click', () => showPlotDetail(cell.dataset.id));
  });
}

function showPlotDetail(id) {
  state.selectedPlot = id;
  const land = LANDS.find((l) => l.id === id);
  const city = cityById(land.city);
  document.querySelectorAll('.rs-cell').forEach((c) => c.classList.toggle('selected', c.dataset.id === id));
  const wa = waLink(land.phone, state.lang === 'en'
    ? `Hello, I found your land ${land.rs} at ${L(land.area)} on BhumiSetu and I am interested.`
    : `আসসালামু আলাইকুম, ভূমি সেতুতে আপনার ${land.rs} — ${L(land.area)} জমিটি দেখে আগ্রহী হয়েছি।`);
  const box = document.getElementById('plotDetail');
  box.innerHTML = `
    <div class="detail-panel">
      <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
        <div>
          <h4>${esc(L(land.area))} — ${esc(L(city))}</h4>
          <div class="muted" style="font-size:13.5px">${esc(land.id)} · ${esc(land.rs)}</div>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">${statusBadge(land.status)}${usageBadge(land.usage)}</div>
      </div>
      <div class="detail-grid">
        <div class="detail-item"><small>${state.lang === 'en' ? EN['map.detail.owner'] : 'জমির মালিক'}</small><b>${esc(L(land.owner))}</b></div>
        <div class="detail-item"><small>${state.lang === 'en' ? EN['map.detail.cs'] : 'চা.সি. নং'}</small><b>${esc(rsText(land.cs))}</b></div>
        <div class="detail-item"><small>${state.lang === 'en' ? EN['map.detail.rs'] : 'রা.সি. নং'}</small><b>${esc(rsText(land.rs))}</b></div>
        <div class="detail-item"><small>${state.lang === 'en' ? EN['map.detail.porcha'] : 'পর্চা নং'}</small><b>${esc(rsText(land.porcha))}</b></div>
        <div class="detail-item"><small>${state.lang === 'en' ? EN['map.detail.area'] : 'জমির পরিমাণ'}</small><b>${fmtNum(land.m2)} ${state.lang === 'en' ? 'sq. meters' : 'বর্গমিটার'}</b></div>
        <div class="detail-item"><small>${state.lang === 'en' ? EN['map.detail.usage'] : 'ব্যবহারের ধরন'}</small><b>${L(USAGE[land.usage])}</b></div>
        <div class="detail-item"><small>${state.lang === 'en' ? EN['map.detail.tax'] : 'জমির খাজনা'}</small><b class="${land.taxPaid ? 'ok' : 'no'}">${land.taxPaid ? '✓ ' + (state.lang === 'en' ? EN['map.detail.paid'] : 'পরিশোধিত') : '✗ ' + (state.lang === 'en' ? EN['map.detail.due'] : 'বকেয়া')}</b></div>
        <div class="detail-item"><small>${state.lang === 'en' ? EN['map.detail.paper'] : 'কাগজপত্রের অবস্থা'}</small><b class="${land.paperOK ? 'ok' : 'no'}">${land.paperOK ? '✓ ' + (state.lang === 'en' ? EN['map.detail.updated'] : 'হালনাগাদ') : '✗ ' + (state.lang === 'en' ? EN['map.detail.outdated'] : 'হালনাগাদ নয়')}</b></div>
        <div class="detail-item" style="grid-column:1/-1"><small>${state.lang === 'en' ? EN['map.detail.price'] : 'আনুমানিক মূল্য'}</small><b class="price-tag" style="font-size:20px">${fmtPrice(land.price)}</b></div>
      </div>
      <div style="margin-bottom:14px">
        <b style="color:var(--g800)">${state.lang === 'en' ? EN['map.detail.buytitle'] : 'এই জমিতে আগ্রহী?'}</b>
        <div class="muted" style="font-size:14px">${state.lang === 'en' ? EN['map.detail.buysub'] : 'সরাসরি মালিকের সাথে যোগাযোগ করুন অথবা অনুসন্ধান পাঠান।'}</div>
      </div>
      <div class="detail-actions">
        <a class="btn ${land.status === 'sale' ? 'btn-red' : 'btn-neon'}" href="tel:${land.phone}">${ICONS.phone} ${state.lang === 'en' ? EN['common.call'] : 'কল করুন'}: ${land.phone}</a>
        <a class="btn btn-whatsapp" href="${wa}" target="_blank" rel="noopener">${ICONS.whatsapp} ${state.lang === 'en' ? EN['common.whatsapp'] : 'হোয়াটসঅ্যাপ'}</a>
        <a class="btn btn-primary" href="buy-sell.html?plot=${land.id}">${ICONS.arrow} ${state.lang === 'en' ? EN['map.detail.send'] : 'অনুসন্ধান পাঠান'}</a>
      </div>
    </div>`;
  box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function renderLandTable() {
  const wrap = document.getElementById('cityLandTable');
  if (!wrap) return;
  const city = cityById(state.city);
  const lands = landsOfCity(state.city);
  wrap.innerHTML = `
    <h3 style="color:var(--g800);margin-bottom:14px">${state.lang === 'en' ? EN['map.table.title'] : 'নির্বাচিত শহরের সকল জমি'} — ${esc(L(city))}</h3>
    <div class="table-wrap">
      <table class="data-table">
        <thead><tr>
          <th>${state.lang === 'en' ? EN['map.th.id'] : 'প্লট আইডি'}</th>
          <th>${state.lang === 'en' ? EN['map.th.area'] : 'এলাকা'}</th>
          <th>${state.lang === 'en' ? EN['map.th.rs'] : 'রা.সি.'}</th>
          <th>${state.lang === 'en' ? EN['map.th.usage'] : 'ব্যবহার'}</th>
          <th>${state.lang === 'en' ? EN['map.th.size'] : 'পরিমাণ (বর্গমি)'}</th>
          <th>${state.lang === 'en' ? EN['map.th.status'] : 'অবস্থা'}</th>
          <th>${state.lang === 'en' ? EN['map.th.action'] : 'অ্যাকশন'}</th>
        </tr></thead>
        <tbody>
          ${lands.map((l) => `
            <tr>
              <td><b>${esc(l.id)}</b></td>
              <td>${esc(L(l.area))}</td>
              <td>${esc(rsText(l.rs))}</td>
              <td>${usageBadge(l.usage)}</td>
              <td>${fmtNum(l.m2)}</td>
              <td>${statusBadge(l.status)}</td>
              <td><button class="btn btn-sm btn-outline" data-view="${l.id}">${state.lang === 'en' ? EN['common.viewDetails'] : 'বিস্তারিত'}</button></td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;
  wrap.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => {
    showPlotDetail(b.dataset.view);
    document.getElementById('plotBoard').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }));
}

/* ---------------- LAND PAGE ---------------- */
function renderLandPage() {
  const grid = document.getElementById('landGrid');
  if (!grid) return;
  const f = state.landFilter;
  const list = f === 'all' ? LANDS : LANDS.filter((l) => l.usage === f);
  grid.innerHTML = list.map((l) => landCard(l, 'status-neutral')).join('');
  document.querySelectorAll('#landFilters .chip').forEach((c) =>
    c.classList.toggle('active', c.dataset.filter === f));
}

function initLandFilters() {
  document.querySelectorAll('#landFilters .chip').forEach((c) => {
    c.addEventListener('click', () => {
      state.landFilter = c.dataset.filter;
      renderLandPage();
    });
  });
}

/* ---------------- BUY / SELL PAGE ---------------- */
function renderTradePage() {
  const red = document.getElementById('saleGrid');
  const green = document.getElementById('notsaleGrid');
  if (!red || !green) return;
  red.innerHTML = LANDS.filter((l) => l.status === 'sale').map((l) => landCard(l, 'status-sale')).join('');
  green.innerHTML = LANDS.filter((l) => l.status === 'notsale').map((l) => landCard(l, 'status-notsale')).join('');

  // populate plot select in the form (value preserved across language switches)
  const sel = document.getElementById('tradePlotSelect');
  if (sel) {
    const q = new URLSearchParams(location.search).get('plot');
    const cur = sel.value || (q && LANDS.some((l) => l.id === q) ? q : '');
    sel.innerHTML = LANDS.map((l) => `<option value="${l.id}">${esc(l.id)} — ${esc(L(l.area))} (${esc(L(cityById(l.city)))})</option>`).join('');
    if (cur) sel.value = cur;
  }
}

function renderTradeOptions() {
  const sel = document.getElementById('tradeInterest');
  if (!sel) return;
  const opts = [
    ['buy', 'trade.i.buy'], ['develop', 'trade.i.develop'], ['invest', 'trade.i.invest'], ['inform', 'trade.i.inform']
  ];
  const cur = sel.value;
  sel.innerHTML = opts.map(([v, k]) => `<option value="${v}">${state.lang === 'en' ? EN[k] : { buy: 'আমি কিনতে চাই', develop: 'যৌথ উন্নয়ন করতে চাই', invest: 'বিনিয়োগ করতে চাই', inform: 'পাওয়া গেলে জানান' }[v]}</option>`).join('');
  if (cur) sel.value = cur;
}

/* ---------------- PLOTS PAGE ---------------- */
function renderPlotsPage() {
  const grid = document.getElementById('plotsGrid');
  if (!grid) return;
  const list = LANDS.filter((l) => l.usage === 'commercial');
  grid.innerHTML = list.map((l) => landCard(l, 'status-commercial')).join('');

  const sel = document.getElementById('plotSelect');
  if (sel) {
    const q = new URLSearchParams(location.search).get('plot');
    const cur = sel.value || (q && list.some((l) => l.id === q) ? q : '');
    sel.innerHTML = list.map((l) => `<option value="${l.id}">${esc(l.id)} — ${esc(L(l.area))} (${esc(L(cityById(l.city)))})</option>`).join('');
    if (cur) sel.value = cur;
  }
  const purpose = document.getElementById('plotPurpose');
  if (purpose) {
    const cur = purpose.value;
    const opts = [['shophouse', 'plot.p.shophouse'], ['office', 'plot.p.office'], ['factory', 'plot.p.factory'], ['hotel', 'plot.p.hotel'], ['mixed', 'plot.p.mixed'], ['other', 'plot.p.other']];
    purpose.innerHTML = opts.map(([v, k]) => `<option value="${v}">${state.lang === 'en' ? EN[k] : { shophouse: 'দোকান / শোরুম', office: 'অফিস কমপ্লেক্স', factory: 'কারখানা / শিল্প', hotel: 'হোটেল / রিসোর্ট', mixed: 'মিক্সড-ইউজ প্রকল্প', other: 'অন্যান্য' }[v]}</option>`).join('');
    if (cur) purpose.value = cur;
  }
}

/* ---------------- COMPANIES PAGE ---------------- */
function renderCompanies() {
  const grid = document.getElementById('companyGrid');
  if (!grid) return;
  const key = state.rankTab;
  const sorted = [...COMPANIES].sort((a, b) => b.scores[key] - a.scores[key]);
  grid.innerHTML = sorted.map((c, i) => {
    const stars = '★'.repeat(Math.round(c.rating)) + '☆'.repeat(5 - Math.round(c.rating));
    return `
    <article class="company-card ${i === 0 ? 'top1' : i === 1 ? 'top2' : i === 2 ? 'top3' : ''}">
      <div class="company-media">
        <img src="${COMP_IMG[c.id] || 'images/company-apartment.jpg'}" alt="" loading="lazy">
        <div class="rank-no">#${i + 1}</div>
      </div>
      <h3>${esc(L(c.name))}</h3>
      <div class="type">${esc(L(c.type))}</div>
      <div class="stars" title="${c.rating}">${stars} <span class="muted" style="font-size:13px;letter-spacing:0">${c.rating}</span></div>
      <div class="company-stats">
        <div><b>${fmtNum(c.properties)}</b><span>${state.lang === 'en' ? EN['comp.c.properties'] : 'প্রপার্টি'}</span></div>
        <div><b>${fmtNum(c.clients)}+</b><span>${state.lang === 'en' ? EN['comp.c.clients'] : 'ক্লায়েন্ট'}</span></div>
        <div><b>${state.lang === 'bn' ? toBnDigits(c.years) : c.years}</b><span>${state.lang === 'en' ? EN['comp.c.years'] : 'বছর অভিজ্ঞতা'}</span></div>
      </div>
      <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700">
        <span class="muted">${state.lang === 'en' ? EN['comp.c.score'] : 'স্কোর'}</span>
        <span style="color:var(--g700)">${state.lang === 'bn' ? toBnDigits(c.scores[key]) : c.scores[key]}/100</span>
      </div>
      <div class="score-bar-wrap"><div class="score-bar" style="width:${c.scores[key]}%"></div></div>
      <div style="margin:14px 0 16px">
        ${c.verified ? `<span class="badge badge-gold">${ICONS.check.replace('<svg', '<svg width="13" height="13"')} ${state.lang === 'en' ? EN['comp.c.verified'] : 'যাচাইকৃত কোম্পানি'}</span>` : ''}
      </div>
      <a class="btn btn-primary btn-block btn-sm" href="plots.html">${state.lang === 'en' ? EN['comp.c.view'] : 'প্রপার্টি দেখুন'} ${ICONS.arrow}</a>
    </article>`;
  }).join('');

  document.querySelectorAll('.rank-tab').forEach((tab) =>
    tab.classList.toggle('active', tab.dataset.rank === key));
}

function initRankTabs() {
  document.querySelectorAll('.rank-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      state.rankTab = tab.dataset.rank;
      renderCompanies();
    });
  });
}

function renderCompanyTypeOptions() {
  const sel = document.getElementById('compType');
  if (!sel) return;
  const opts = [['developer', 'comp.t.developer'], ['realestate', 'comp.t.realestate'], ['land', 'comp.t.land'], ['infra', 'comp.t.infra']];
  const cur = sel.value;
  sel.innerHTML = opts.map(([v, k]) => `<option value="${v}">${state.lang === 'en' ? EN[k] : { developer: 'ডেভেলপার', realestate: 'রিয়েল এস্টেট', land: 'জমি উন্নয়ন', infra: 'অবকাঠামো' }[v]}</option>`).join('');
  if (cur) sel.value = cur;
}

/* ---------------- Forms ---------------- */
function initForms() {
  document.addEventListener('submit', (e) => {
    const form = e.target.closest('form[data-form]');
    if (!form) return;
    e.preventDefault();
    const okMsg = form.dataset.success || (state.lang === 'en' ? 'Submitted successfully!' : 'সফলভাবে জমা হয়েছে!');
    const success = form.querySelector('.form-success');
    if (success) {
      success.innerHTML = `${ICONS.check.replace('<svg', '<svg width="18" height="18" style="vertical-align:-3px;margin-right:6px"')}${okMsg}`;
      success.classList.add('show');
      success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    toast(okMsg);
    form.reset();
  });
}

/* ---------------- Page re-render on language switch ---------------- */
function rerenderPage() {
  const page = document.body.dataset.page;
  if (page === 'map') { renderMap(); }
  else if (page === 'land') { renderLandPage(); }
  else if (page === 'trade') { renderTradePage(); renderTradeOptions(); }
  else if (page === 'plots') { renderPlotsPage(); }
  else if (page === 'companies') { renderCompanies(); renderCompanyTypeOptions(); }
  if (window.__observeReveals) {
    document.querySelectorAll('.reveal').forEach((n) => n.classList.add('visible'));
  }
}

/* ---------------- Boot ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  injectChrome();
  initChrome();
  initLang();
  initForms();

  const page = document.body.dataset.page;
  if (page === 'map') { renderMap(); }
  if (page === 'land') { renderLandPage(); initLandFilters(); }
  if (page === 'trade') { renderTradePage(); renderTradeOptions(); }
  if (page === 'plots') { renderPlotsPage(); }
  if (page === 'companies') { renderCompanies(); initRankTabs(); renderCompanyTypeOptions(); }

  if (window.__observeReveals) window.__observeReveals();
});
