// Shared English / Swedish switch for the whole arcade.
//
// Usage in a page:
//   <script src="lang.js"></script>            (or ../lang.js from games/)
//   Lang.init({ en: { title: 'Fork Pop', hello: 'Hi {name}!' }, sv: { ... } });
//   <h1 data-i18n="hello"></h1>                 static text, swapped automatically
//   Lang.t('hello', { name: 'Korv' })           text built in JavaScript
//   Lang.onChange(l => rerender())              redraw dynamic text when the language flips
//   someElement.appendChild(Lang.toggle())      the EN | SV switch
//
// The choice is stored in localStorage, so it follows you between games.
// First visit: ?lang=sv / ?lang=en in the URL wins, otherwise the device language decides.
(function () {
  const KEY = 'arcade-lang';
  let stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  const fromUrl = new URLSearchParams(location.search).get('lang');
  const deviceSwedish = (navigator.languages || [navigator.language || '']).some(l => /^sv\b/i.test(l));
  let lang = fromUrl === 'sv' || fromUrl === 'en' ? fromUrl : stored === 'sv' || stored === 'en' ? stored : deviceSwedish ? 'sv' : 'en';
  if (fromUrl) save();

  let dict = { en: {}, sv: {} };
  const listeners = [], toggles = [];

  function save() { try { localStorage.setItem(KEY, lang); } catch (e) {} }

  function t(key, vars) {
    let s = (dict[lang] && dict[lang][key]) ?? dict.en[key] ?? key;
    if (vars) s = String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }

  function apply(root) {
    root = root || document;
    document.documentElement.lang = lang;
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    // Only for markup that lives in the page's own dictionary (e.g. <b>, <kbd>), never for user input.
    root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    root.querySelectorAll('[data-i18n-alt]').forEach(el => { el.setAttribute('alt', t(el.dataset.i18nAlt)); });
    if (dict.en.title) document.title = t('title');
  }

  function set(l) {
    if ((l !== 'en' && l !== 'sv') || l === lang) return;
    lang = l; save(); apply(); paintToggles();
    listeners.forEach(f => { try { f(lang); } catch (e) { console.error(e); } });
  }

  function paintToggles() {
    toggles.forEach(el => el.querySelectorAll('button').forEach(b => {
      const on = b.dataset.l === lang;
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
    }));
  }

  // Default look; a page can restyle .lang-toggle / .lang-toggle button / .lang-toggle .on
  const style = document.createElement('style');
  style.textContent =
    '.lang-toggle{display:inline-flex;gap:2px;padding:3px;border-radius:999px;background:rgba(255,255,255,.16);vertical-align:middle;touch-action:manipulation}' +
    '.lang-toggle button{font:inherit;font-size:13px;font-weight:700;line-height:1;padding:7px 10px;border:0;border-radius:999px;background:none;color:inherit;cursor:pointer;opacity:.75}' +
    '.lang-toggle button.on{background:#fff;color:#222;opacity:1}';
  document.head.prepend(style); // first, so each page's own .lang-toggle styles win

  function toggle() {
    const el = document.createElement('div');
    el.className = 'lang-toggle'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', 'Language / Språk');
    for (const [l, label] of [['en', 'EN'], ['sv', 'SV']]) {
      const b = document.createElement('button');
      b.type = 'button'; b.dataset.l = l; b.textContent = label;
      b.setAttribute('aria-label', l === 'en' ? 'English' : 'Svenska');
      // stop the click reaching game canvases underneath
      b.addEventListener('pointerdown', e => e.stopPropagation());
      b.addEventListener('click', e => { e.stopPropagation(); set(l); });
      el.appendChild(b);
    }
    toggles.push(el); paintToggles();
    return el;
  }

  window.Lang = {
    get lang() { return lang; },
    t, set, apply, toggle,
    onChange(f) { listeners.push(f); },
    init(d) { dict = { en: d.en || {}, sv: d.sv || {} }; apply(); },
  };
})();
