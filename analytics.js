// Lilou Books: cookie consent + Google Analytics 4 conversions.
// Nothing is loaded from Google until the visitor accepts.
// Events: generate_lead {form}, contact_click {method}, workshop_signup_click, shop_order {value}.
// Other scripts can call window.lilouTrack(name, params). Never pass names, emails or phones.
(function () {
  var ID = 'G-03DHCQ1RWB', KEY = 'lb_consent', on = false;
  var en = (document.documentElement.lang || '').indexOf('en') === 0;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function start() {
    if (on) return; on = true;
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    gtag('config', ID, { allow_google_signals: false });
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
    document.head.appendChild(s);
  }
  window.lilouTrack = function (name, params) {
    if (!on) return;
    var p = params || {}; p.transport_type = 'beacon'; gtag('event', name, p);
  };

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var h = a.href;
    if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(h)) window.lilouTrack('contact_click', { method: 'whatsapp' });
    else if (/^tel:/.test(h)) window.lilouTrack('contact_click', { method: 'phone' });
    else if (/^mailto:/.test(h)) window.lilouTrack('contact_click', { method: 'email' });
    else if (/^https:\/\/([a-z0-9-]+\.)*(grow\.link|smarticket\.co\.il)\//.test(h)) window.lilouTrack('workshop_signup_click', {});
  }, true);

  // Forms that post straight to Formspree. Forms sent with fetch report their own success.
  document.addEventListener('submit', function (e) {
    var f = e.target;
    if (!e.defaultPrevented && /formspree\.io/.test(f.getAttribute('action') || '')) {
      var s = f.elements.service;
      window.lilouTrack('generate_lead', { form: 'contact', service: s ? s.value : '' });
    }
  });

  function banner() {
    var t = en
      ? ['We use cookies to learn how visitors use the site and improve it.', 'Privacy', 'Accept', 'Decline']
      : ['אנחנו משתמשים בעוגיות כדי להבין איך גולשים באתר ולשפר אותו.', 'מדיניות פרטיות', 'מאשרים', 'לא, תודה'];
    var st = document.createElement('style');
    st.textContent = '#lbCookies{position:fixed;left:20px;bottom:20px;z-index:9998;width:380px;max-width:calc(100vw - 32px);box-sizing:border-box;margin:0;padding:16px;background:#fff;color:#4a3a28;border:1px solid #e5d8c6;border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.16);font:15px/1.6 Heebo,Arial,sans-serif}' +
      '#lbCookies a{color:#7a5c34;text-decoration:underline}#lbCookies div{display:flex;gap:10px;margin-top:12px}' +
      '#lbCookies button{flex:1;min-height:44px;border:1px solid #7a5c34;border-radius:50px;background:#fff;color:#5f4526;font:inherit;font-weight:700;cursor:pointer}' +
      '#lbCookies button:focus-visible{outline:3px solid #c9a96e;outline-offset:2px}' +
      '@media(max-width:600px){#lbCookies{left:16px;bottom:84px}}';
    document.head.appendChild(st);
    var b = document.createElement('section'); b.id = 'lbCookies'; b.dir = en ? 'ltr' : 'rtl';
    b.setAttribute('aria-label', en ? 'Cookies' : 'עוגיות');
    b.innerHTML = '<span>' + t[0] + ' <a href="/shop/terms.html#privacy">' + t[1] + '</a></span><div><button type="button" data-c="granted">' + t[2] + '</button><button type="button" data-c="denied">' + t[3] + '</button></div>';
    b.addEventListener('click', function (e) {
      var c = e.target.getAttribute('data-c'); if (!c) return;
      set(c); b.remove(); if (c === 'granted') start();
    });
    document.body.appendChild(b);
  }

  function ready() {
    if (get() !== 'granted' && get() !== 'denied') banner();
    var r = document.querySelector('[data-cookie-reset]');
    if (r) r.addEventListener('click', function () {
      try { localStorage.removeItem(KEY); } catch (e) {}
      document.cookie.split(';').forEach(function (c) {
        var n = c.split('=')[0].trim();
        if (n.indexOf('_ga') === 0) ['', ';domain=.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
          document.cookie = n + '=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/' + d;
        });
      });
      location.reload();
    });
  }
  if (get() === 'granted') start();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', ready); else ready();
})();
