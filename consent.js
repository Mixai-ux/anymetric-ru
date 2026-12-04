(function () {
  var K = 'am_consent', CID = 'wnuy5iu5x3';
  var L = {
    en: ['We use cookies for session recordings (Microsoft Clarity) only if you agree. Basic visit statistics (Plausible) use no cookies.', 'Accept', 'Decline', 'Cookie settings'],
    de: ['Wir verwenden Cookies für Sitzungsaufzeichnungen (Microsoft Clarity) nur mit Ihrer Zustimmung. Einfache Besuchsstatistiken (Plausible) kommen ohne Cookies aus.', 'Akzeptieren', 'Ablehnen', 'Cookie-Einstellungen'],
    ru: ['Cookie для записи сессий (Microsoft Clarity) используются только с вашего согласия. Базовая статистика посещений (Plausible) работает без cookie.', 'Принять', 'Отклонить', 'Настройки cookie']
  };
  var lang = (document.documentElement.lang || 'en').slice(0, 2); var T = L[lang] || L.en;
  function get() { try { return localStorage.getItem(K); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(K, v); } catch (e) {} }
  function loadClarity() {
    if (window.__amClarity) return; window.__amClarity = 1;
    (function (c, l, a, r, i, t, y) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(window, document, 'clarity', 'script', CID);
  }
  function clearClarity() {
    try { document.cookie.split(';').forEach(function (c) { var n = c.split('=')[0].trim(); if (n === '_clck' || n === '_clsk' || n === 'CLID' || n === 'MUID') { document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'; document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=.' + location.hostname; } }); } catch (e) {}
  }
  function show() {
    if (document.getElementById('amConsent')) return;
    var s = document.createElement('style');
    s.textContent = '#amConsent{position:fixed;left:12px;right:12px;bottom:12px;z-index:200;background:#111110;color:#ecebe4;border:1px solid #ecebe4;padding:16px;font:14px/1.45 "Inter Tight",Inter,system-ui,sans-serif;display:flex;flex-direction:column;gap:12px;max-width:640px}#amConsent p{margin:0}#amConsent .r{display:flex;gap:8px}#amConsent button{flex:1;min-height:44px;padding:0 16px;font:700 14px "Inter Tight",Inter,system-ui,sans-serif;cursor:pointer;border:1px solid #ecebe4;background:transparent;color:#ecebe4}#amConsent button.y{background:#ecebe4;color:#111110}@media(min-width:760px){#amConsent{left:20px;right:auto;bottom:20px}}';
    document.head.appendChild(s);
    var d = document.createElement('div'); d.id = 'amConsent'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', T[3]);
    d.innerHTML = '<p></p><div class="r"><button type="button" class="n"></button><button type="button" class="y"></button></div>';
    d.querySelector('p').textContent = T[0]; d.querySelector('.y').textContent = T[1]; d.querySelector('.n').textContent = T[2];
    d.querySelector('.y').onclick = function () { set('yes'); d.remove(); loadClarity(); };
    d.querySelector('.n').onclick = function () { set('no'); d.remove(); clearClarity(); };
    document.body.appendChild(d);
  }
  window.amConsent = function () { set(''); show(); };
  var v = get();
  if (v === 'yes') loadClarity();
  else if (v !== 'no') { if (document.body) show(); else document.addEventListener('DOMContentLoaded', show); }
})();
