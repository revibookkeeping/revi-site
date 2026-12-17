/* REVI guide offers (Dec 17 2026).
   Loaded on every guide by the Post Blog Item Code Injection (blocks/guides/post-end-injection.html).
   For a guide listed below, it adds an offer box right before the named heading, and on phones a slim bar
   that slides up once the reader scrolls past the box. The bar sits left of the chat bubble and stays closed
   for the visit once dismissed. Styles: styles.css, "Guide offer box and phone bar".
   To add an offer to another guide, add an entry keyed by the guide's URL slug. */
(function () {
  var OFFERS = {
    'do-i-need-to-send-1099s-to-my-contractors': {
      before: "Who usually doesn't",
      title: 'Want your 1099s handled this year?',
      body: "We can file your 1099-NECs this January, from collecting W-9s to sending the forms. Book a short call and we'll go over what you need before the February 1 deadline.",
      bar: 'Want us to file your 1099s?'
    }
  };

  function run() {
    var slug = location.pathname.replace(/\/+$/, '').split('/').pop();
    var offer = OFFERS[slug];
    var content = document.querySelector('.blog-item-content');
    if (!offer || !content || document.querySelector('.rds-guide-offer')) return;

    var target = null;
    var heads = content.querySelectorAll('h2, h3');
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].textContent.replace(/[\u2018\u2019]/g, "'").trim() === offer.before) { target = heads[i]; break; }
    }
    if (!target) return;

    var box = document.createElement('div');
    box.className = 'rds-guide-offer';
    var t = document.createElement('p'); t.className = 'rds-guide-offer__title'; t.textContent = offer.title;
    var b = document.createElement('p'); b.className = 'rds-guide-offer__body'; b.textContent = offer.body;
    var a = document.createElement('a'); a.className = 'rds-button'; a.href = '/book-a-call'; a.textContent = 'Book a Call';
    box.appendChild(t); box.appendChild(b); box.appendChild(a);
    target.parentNode.insertBefore(box, target);

    try { if (sessionStorage.getItem('rdsGuideBarClosed')) return; } catch (e) {}
    var bar = document.createElement('div');
    bar.className = 'rds-guide-bar';
    bar.innerHTML = '<span class="rds-guide-bar__text"></span><a href="/book-a-call">Book a call</a><button type="button" aria-label="Close">&times;</button>';
    bar.querySelector('.rds-guide-bar__text').textContent = offer.bar;
    document.body.appendChild(bar);
    var closed = false;
    function check() { if (!closed) bar.classList.toggle('is-on', box.getBoundingClientRect().bottom < 0); }
    window.addEventListener('scroll', check, { passive: true });
    bar.querySelector('button').addEventListener('click', function () {
      closed = true; bar.classList.remove('is-on');
      try { sessionStorage.setItem('rdsGuideBarClosed', '1'); } catch (e) {}
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run); else run();
})();
