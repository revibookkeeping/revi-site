/* REVI guide offers (Dec 17 2026).
   Loaded on every guide by the Post Blog Item Code Injection (blocks/guides/post-end-injection.html).
   For a guide listed below, it adds an offer box right before the named heading, and on phones a slim bar
   that slides up once the reader scrolls past the box. The bar sits left of the chat bubble and stays closed
   for the visit once dismissed. Styles: styles.css, "Guide offer box and phone bar".
   To add an offer to another guide, add an entry keyed by the guide's URL slug. */
(function () {
  var OFFERS = {
    'what-does-my-cpa-need-from-me-at-the-end-of-the-year': {
      before: 'Where it usually falls apart',
      title: 'Want your books ready before your CPA asks?',
      body: "We keep your books reconciled every month and broken out by property, so the year-end package is ready when tax season comes. Book a short call and we'll go over where your books stand.",
      bar: 'Want your books ready for your CPA?'
    },
    'do-i-need-to-send-1099s-to-my-contractors': {
      before: "Who usually doesn't",
      title: 'Want your 1099s handled this year?',
      body: "We can file your 1099-NECs this January, from collecting W-9s to sending the forms. Book a short call and we'll go over what you need before the February 1 deadline.",
      bar: 'Want us to file your 1099s?'
    },
    'how-do-i-record-a-cash-out-refinance-on-a-rental-property': {
      before: 'Why this matters later',
      title: 'Not sure the refinance was recorded right?',
      body: "We can go through how the refinance was entered in QuickBooks Online and correct it before your CPA needs the numbers. Book a short call and we'll go over it.",
      bar: 'Want help recording your refinance?'
    },
    'how-do-i-keep-the-books-for-properties-in-more-than-one-llc': {
      before: 'When money moves between LLCs',
      title: 'Want each LLC kept on its own books?',
      body: "We set up books for each LLC in QuickBooks Online and keep them reconciled every month, including money that moves between them. Book a short call and we'll go over how your properties are held.",
      bar: 'Want each LLC kept separate?'
    },
    'how-does-depreciation-work-on-a-rental-property': {
      before: 'What happens when you sell',
      title: 'Want your property costs recorded the right way?',
      body: "We record each property's purchase and improvement costs in your books, so your CPA has what they need for the depreciation schedule. Book a short call and we'll go over your properties.",
      bar: 'Want your property costs in order?'
    },
    'my-books-are-a-year-behind-what-does-a-bookkeeping-cleanup-involve': {
      before: "What you'll need to gather",
      title: 'Ready to get your books caught up?',
      body: "We do cleanup and catch-up bookkeeping in QuickBooks Online and bring your books current, reconciled to your statements. Book a short call and we'll go over how far behind they are.",
      bar: 'Want help catching up your books?'
    },
    'do-i-still-need-my-own-books-if-i-have-a-property-manager': {
      before: 'Common problems when the statement is the only record',
      title: 'Want your owner statements in your books?',
      body: "We record your property manager's statements in QuickBooks Online together with the costs you pay yourself, so each property's numbers are complete. Book a short call and we'll go over your setup.",
      bar: 'Want your statements in your books?'
    },
    'whats-the-best-way-to-track-rehab-costs-for-each-flip-or-brrrr-property': {
      before: 'Reconcile loan draws',
      title: 'Want each project tracked from day one?',
      body: "We set up each flip or BRRRR project in QuickBooks Online and record its costs and loan draws as they happen. Book a short call and we'll go over what you have running.",
      bar: 'Want each project tracked for you?'
    },
    'how-do-i-know-if-my-rental-properties-are-actually-making-money': {
      before: 'What to look at once the books are set up this way',
      title: 'Want to see what each property made?',
      body: "We keep your books with profit and loss by property, reconciled every month. Book a short call and we'll go over your properties.",
      bar: 'Want profit by property?'
    },
    'how-do-i-figure-out-how-much-profit-i-actually-made-on-a-house-flip': {
      before: 'How to get the real number on the next one',
      title: 'Want to know what your next flip cleared?',
      body: "We track each flip as its own project in QuickBooks Online, from purchase through closing, so the profit number includes every cost. Book a short call and we'll go over your next project.",
      bar: 'Want each flip tracked for you?'
    },
    'should-i-hire-a-bookkeeper-for-my-rental-properties-or-keep-using-a-spreadsheet': {
      before: 'What a bookkeeper changes',
      title: 'Ready to move off the spreadsheet?',
      body: "We move your records into QuickBooks Online and keep them reconciled every month, with profit and loss by property. Book a short call and we'll go over what you have now.",
      bar: 'Ready to move off the spreadsheet?'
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
