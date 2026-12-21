/* AI-Q · Contacto sin fricción
   - Todo link mailto: a Fede sale con asunto y cuerpo pre-armados, en el
     idioma de la página, con el nombre de la solución que se estaba viendo.
   - Si el correo de la computadora no se abre, aparece un aviso con
     "Abrir en Gmail", "Abrir en Outlook" y "Copiar dirección".
   - Botón flotante de WhatsApp con el mensaje ya escrito.
   Para desactivar el botón en una página: <html data-no-fab>.
*/
(function () {
  var EMAIL = 'fedeandino@ai-q.fit';
  var OUR = /^(fedeandino@ai-q\.fit|fede@fedeandino\.com)$/i;
  var WA = '541128575753';

  var T = {
    es: {
      hi: 'Hola Fede,',
      saw: function (t) { return 'Vi «' + t + '» en ai-q.fit y quiero ver si aplica a nuestro caso.'; },
      sawHome: 'Vi ai-q.fit y quiero ver qué podemos automatizar en nuestro equipo.',
      fields: ['Empresa:', 'Mi rol:', 'Qué hacemos hoy a mano:', 'Volumen aproximado por mes:', 'Sistemas que usamos (ERP, planillas, mail):'],
      when: '¿Hablamos 20 minutos? Me queda bien:',
      bye: 'Gracias.',
      subj: function (t) { return 'Consulta desde ai-q.fit: ' + t; },
      wa: function (t) { return 'Hola Fede, vi «' + t + '» en ai-q.fit y quiero consultar por nuestro caso.'; },
      waHome: 'Hola Fede, vi ai-q.fit y quiero consultar qué podemos automatizar.',
      toast: '¿No se abrió tu correo? Escribinos desde acá:',
      gmail: 'Abrir en Gmail', outlook: 'Abrir en Outlook', copy: 'Copiar dirección', copied: '¡Copiada!',
      fab: 'Escribinos por WhatsApp'
    },
    en: {
      hi: 'Hi Fede,',
      saw: function (t) { return 'I saw "' + t + '" on ai-q.fit and would like to check whether it fits our case.'; },
      sawHome: 'I saw ai-q.fit and would like to see what we could automate in our team.',
      fields: ['Company:', 'My role:', 'What we do by hand today:', 'Approximate monthly volume:', 'Systems we use (ERP, spreadsheets, email):'],
      when: 'Can we talk for 20 minutes? Good times for me:',
      bye: 'Thanks.',
      subj: function (t) { return 'Enquiry from ai-q.fit: ' + t; },
      wa: function (t) { return 'Hi Fede, I saw "' + t + '" on ai-q.fit and would like to ask about our case.'; },
      waHome: 'Hi Fede, I saw ai-q.fit and would like to ask what we could automate.',
      toast: 'Mail app didn\u2019t open? Write to us from here:',
      gmail: 'Open in Gmail', outlook: 'Open in Outlook', copy: 'Copy address', copied: 'Copied!',
      fab: 'Message us on WhatsApp'
    },
    pt: {
      hi: 'Olá Fede,',
      saw: function (t) { return 'Vi «' + t + '» no ai-q.fit e quero ver se serve para o nosso caso.'; },
      sawHome: 'Vi o ai-q.fit e quero ver o que podemos automatizar na nossa equipe.',
      fields: ['Empresa:', 'Meu cargo:', 'O que fazemos hoje à mão:', 'Volume aproximado por mês:', 'Sistemas que usamos (ERP, planilhas, e-mail):'],
      when: 'Podemos conversar 20 minutos? Fico bem em:',
      bye: 'Obrigado.',
      subj: function (t) { return 'Consulta pelo ai-q.fit: ' + t; },
      wa: function (t) { return 'Olá Fede, vi «' + t + '» no ai-q.fit e quero consultar sobre o nosso caso.'; },
      waHome: 'Olá Fede, vi o ai-q.fit e quero consultar o que podemos automatizar.',
      toast: 'O seu e-mail não abriu? Escreva daqui:',
      gmail: 'Abrir no Gmail', outlook: 'Abrir no Outlook', copy: 'Copiar endereço', copied: 'Copiado!',
      fab: 'Fale pelo WhatsApp'
    }
  };

  function lang() {
    var l = (document.documentElement.getAttribute('lang') || 'es').slice(0, 2).toLowerCase();
    return T[l] ? l : 'es';
  }

  function isHome() {
    return /(^|\/)(index\.html)?$/.test(location.pathname);
  }

  // Name of what the visitor is looking at, from the page title.
  function topic() {
    var t = (document.title || '').replace(/\s*[|·]\s*AI-Q\s*$/i, '').replace(/^AI-Q\s*·\s*/i, '');
    t = t.split(' · ')[0].trim();
    return t || 'AI-Q';
  }

  function enc(s) { return encodeURIComponent(s); }

  function build(subjectIn) {
    var L = T[lang()];
    var home = isHome();
    var subject = subjectIn || L.subj(home ? 'AI-Q' : topic());
    var lines = [L.hi, '', home ? L.sawHome : L.saw(topic()), ''];
    L.fields.forEach(function (f) { lines.push('\u2022 ' + f + ' '); });
    lines.push('', L.when + ' ', '', L.bye, '', '\u2014', location.href.split('#')[0]);
    return { subject: subject, body: lines.join('\n') };
  }

  // ───────── Toast with webmail fallbacks ─────────
  var toastEl, toastTimer;
  function showToast(m) {
    var L = T[lang()];
    if (toastEl) toastEl.remove();
    toastEl = document.createElement('div');
    toastEl.className = 'fx-toast';
    toastEl.setAttribute('role', 'status');
    var gmail = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + enc(EMAIL) + '&su=' + enc(m.subject) + '&body=' + enc(m.body);
    var outlook = 'https://outlook.office.com/mail/deeplink/compose?to=' + enc(EMAIL) + '&subject=' + enc(m.subject) + '&body=' + enc(m.body);
    toastEl.innerHTML =
      '<button class="fx-x" aria-label="Cerrar">\u00d7</button>' +
      '<div class="fx-t"></div>' +
      '<div class="fx-row">' +
      '<a class="fx-b" target="_blank" rel="noopener" data-k="gmail"></a>' +
      '<a class="fx-b" target="_blank" rel="noopener" data-k="outlook"></a>' +
      '<button class="fx-b" data-k="copy"></button>' +
      '</div><div class="fx-mail"></div>';
    toastEl.querySelector('.fx-t').textContent = L.toast;
    toastEl.querySelector('.fx-mail').textContent = EMAIL;
    var g = toastEl.querySelector('[data-k=gmail]'); g.href = gmail; g.textContent = L.gmail;
    var o = toastEl.querySelector('[data-k=outlook]'); o.href = outlook; o.textContent = L.outlook;
    var c = toastEl.querySelector('[data-k=copy]'); c.textContent = L.copy;
    c.addEventListener('click', function () {
      var done = function () { c.textContent = L.copied; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(done, function () { fallbackCopy(); done(); });
      } else { fallbackCopy(); done(); }
    });
    toastEl.querySelector('.fx-x').addEventListener('click', function () { toastEl.remove(); });
    document.body.appendChild(toastEl);
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { if (toastEl) toastEl.classList.add('fx-out'); }, 15000);
  }
  function fallbackCopy() {
    var ta = document.createElement('textarea');
    ta.value = EMAIL; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    ta.remove();
  }

  // ───────── Every mailto to us goes out pre-written ─────────
  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href^="mailto:"]');
    if (!a) return;
    var raw = a.getAttribute('href').slice(7);
    var addr = decodeURIComponent(raw.split('?')[0]);
    if (!OUR.test(addr)) return;
    var q = raw.indexOf('?') >= 0 ? raw.split('?')[1] : '';
    var subj = null;
    q.split('&').forEach(function (kv) {
      var p = kv.split('=');
      if (p[0].toLowerCase() === 'subject' && p[1]) {
        try { subj = decodeURIComponent(p[1]); } catch (e) { subj = p[1]; }
      }
    });
    subj = a.getAttribute('data-subject-' + lang()) || subj;
    if (subj && !/ai-q/i.test(subj)) subj = T[lang()].subj(subj);
    var m = build(subj);
    ev.preventDefault();
    window.location.href = 'mailto:' + EMAIL + '?subject=' + enc(m.subject) + '&body=' + enc(m.body);
    setTimeout(function () { showToast(m); }, 600);
  });

  // Plain-text address shown on hover / copied correctly even without JS click.
  function fixAddresses() {
    document.querySelectorAll('a[href^="mailto:"]').forEach(function (a) {
      var addr = decodeURIComponent(a.getAttribute('href').slice(7).split('?')[0]);
      if (OUR.test(addr) && a.textContent.trim() === addr) a.textContent = EMAIL;
    });
  }

  // ───────── WhatsApp: pre-written message everywhere ─────────
  function waText() {
    var L = T[lang()];
    return (isHome() ? L.waHome : L.wa(topic()));
  }
  function waHref() { return 'https://wa.me/' + WA + '?text=' + enc(waText()); }

  function fab() {
    var html = document.documentElement;
    if (html.hasAttribute('data-no-fab')) return;
    if (/\/(panel|baja)\//.test(location.pathname)) return;
    var a = document.createElement('a');
    a.className = 'fx-fab';
    a.target = '_blank';
    a.rel = 'noopener';
    a.href = waHref();
    a.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z"/></svg><span></span>';
    var label = a.querySelector('span');
    var refresh = function () {
      label.textContent = T[lang()].fab;
      a.setAttribute('aria-label', T[lang()].fab);
      a.href = waHref();
    };
    refresh();
    a.addEventListener('mouseenter', refresh);
    a.addEventListener('focus', refresh);
    a.addEventListener('touchstart', refresh, { passive: true });
    new MutationObserver(refresh).observe(html, { attributes: true, attributeFilter: ['lang'] });
    document.body.appendChild(a);
  }

  // WhatsApp links with no message get one.
  function fixWa() {
    document.querySelectorAll('a[href*="wa.me/"]').forEach(function (a) {
      if (a.classList.contains('fx-fab')) return;
      if (a.href.indexOf('text=') < 0) a.href = a.href.split('?')[0] + '?text=' + enc(waText());
    });
  }

  function init() { fixAddresses(); fixWa(); fab(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
