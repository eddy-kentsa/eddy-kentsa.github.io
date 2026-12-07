// Shared behaviour for every page: theme, language, menu, product rendering.
// Each page sets <body data-page="home|lab|product">.

(function () {
  var root = document.documentElement;
  var page = document.body.getAttribute('data-page');
  var products = null;
  var activeFilter = 'all';

  // ---------- Helpers ----------

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function doneCount(product) {
    return MILESTONES.filter(function (m) { return product.milestones && product.milestones[m]; }).length;
  }

  function statusBadge(product) {
    return '<span class="badge badge--status" data-status="' + product.status + '">' +
      escapeHtml(t('status.' + product.status)) + '</span>';
  }

  function progressBar(product) {
    var done = doneCount(product);
    var steps = MILESTONES.map(function (m) {
      return '<span class="progress__step' + (product.milestones[m] ? ' is-done' : '') + '"></span>';
    }).join('');
    return '<div class="progress" data-status="' + product.status + '">' +
      '<div class="progress__head"><span>' + escapeHtml(t('card.progress')) + '</span>' +
      '<span>' + done + ' / ' + MILESTONES.length + '</span></div>' +
      '<div class="progress__bar" role="img" aria-label="' + done + ' / ' + MILESTONES.length + '">' + steps + '</div>' +
      '</div>';
  }

  function productUrl(product) {
    return 'product.html?id=' + encodeURIComponent(product.id);
  }

  function card(product, featured) {
    var top = product.priority
      ? '<span class="card__index">' + escapeHtml(product.priority) + '</span>'
      : '<span class="card__category">' + escapeHtml(localized(product.category)) + '</span>';
    var skills = featured
      ? '<ul class="chips">' + product.skills.map(function (s) { return '<li class="chip">' + escapeHtml(s) + '</li>'; }).join('') + '</ul>'
      : '';
    return '<article class="card' + (featured ? ' card--featured' : '') + ' reveal">' +
      '<div class="card__top">' + top + statusBadge(product) + '</div>' +
      '<div>' +
        '<h3 class="h3 card__title"><a href="' + productUrl(product) + '">' + escapeHtml(localized(product.name)) + '</a></h3>' +
        (product.priority ? '<p class="card__category">' + escapeHtml(localized(product.category)) + '</p>' : '') +
      '</div>' +
      '<p class="card__tagline">' + escapeHtml(localized(product.tagline)) + '</p>' +
      (featured ? '<p class="card__desc">' + escapeHtml(localized(product.description)) + '</p>' : '') +
      skills +
      progressBar(product) +
      '<div class="card__foot">' +
        '<span>' + (product.mvpEstimate ? escapeHtml(t('card.mvp')) + ' · ' + escapeHtml(product.mvpEstimate) : '') + '</span>' +
        '<span class="link-arrow" aria-hidden="true">' + escapeHtml(t('card.details')) + ' →</span>' +
      '</div>' +
    '</article>';
  }

  function loadProducts() {
    if (products) return Promise.resolve(products);
    return fetch('data/products.json')
      .then(function (response) {
        if (!response.ok) throw new Error(response.status);
        return response.json();
      })
      .then(function (data) {
        products = data;
        return data;
      });
  }

  function showLoadError(container) {
    if (container) container.innerHTML = '<p class="empty" role="alert">' + escapeHtml(t('product.loadError')) + '</p>';
  }

  // ---------- Home ----------

  function caseTeaser(product) {
    var levels = ['none', 'review', 'explain', 'live'];
    return '<article class="case reveal">' +
      '<div class="case__body">' +
        '<div class="badges">' + statusBadge(product) + '<span class="badge">' + escapeHtml(localized(product.category)) + '</span>' +
          '<span class="badge">' + escapeHtml(localized(product.period)) + '</span></div>' +
        '<h3 class="h2">' + escapeHtml(localized(product.name)) + '</h3>' +
        '<p class="card__tagline">' + escapeHtml(localized(product.tagline)) + '</p>' +
        '<p class="muted">' + escapeHtml(localized(product.description)) + '</p>' +
        progressBar(product) +
        '<p><a class="btn btn--primary" href="' + productUrl(product) + '">' + escapeHtml(t('work.read')) + ' →</a></p>' +
      '</div>' +
      '<div class="case__visual" role="img" aria-label="' + escapeHtml(t('work.visual')) + '">' +
        levels.map(function (l) {
          return '<div class="level"><span><span class="level__dot level__dot--' + l + '"></span>' +
            escapeHtml(t('level.' + l)) + '</span></div>';
        }).join('') +
      '</div>' +
    '</article>';
  }

  function renderHome() {
    var featuredBox = document.getElementById('lab-featured');
    var workBox = document.getElementById('work-case');
    loadProducts().then(function (list) {
      var shipped = list.filter(function (p) { return p.section === 'shipped'; });
      workBox.innerHTML = shipped.map(caseTeaser).join('');
      var featured = list.filter(function (p) { return p.featured; });
      featuredBox.innerHTML = featured.map(function (p) { return card(p, true); }).join('');
      observeReveals();
    }).catch(function () { showLoadError(featuredBox); });
  }

  // ---------- Lab ----------

  function renderLab() {
    var filtersBox = document.getElementById('lab-filters');
    var groups = {
      featured: document.getElementById('group-featured'),
      season1: document.getElementById('group-season1'),
      season2: document.getElementById('group-season2')
    };
    var emptyBox = document.getElementById('lab-empty');

    loadProducts().then(function (list) {
      var lab = list.filter(function (p) { return p.section === 'season1' || p.section === 'season2'; });
      var present = STATUSES.filter(function (s) { return lab.some(function (p) { return p.status === s; }); });

      filtersBox.innerHTML = ['all'].concat(present).map(function (s) {
        var count = s === 'all' ? lab.length : lab.filter(function (p) { return p.status === s; }).length;
        var label = s === 'all' ? t('lab.all') : t('status.' + s);
        return '<button type="button" class="filter" data-filter="' + s + '" aria-pressed="' + (s === activeFilter) + '">' +
          escapeHtml(label) + '<span class="filter__count">' + count + '</span></button>';
      }).join('');

      filtersBox.querySelectorAll('.filter').forEach(function (button) {
        button.addEventListener('click', function () {
          activeFilter = button.getAttribute('data-filter');
          renderLab();
        });
      });

      var visible = lab.filter(function (p) { return activeFilter === 'all' || p.status === activeFilter; });
      fillGroup(groups.featured, visible.filter(function (p) { return p.featured; }), true);
      fillGroup(groups.season1, visible.filter(function (p) { return p.section === 'season1' && !p.featured; }), false);
      fillGroup(groups.season2, visible.filter(function (p) { return p.section === 'season2'; }), false);
      emptyBox.hidden = visible.length > 0;
      observeReveals();
    }).catch(function () { showLoadError(groups.featured.querySelector('.grid')); });
  }

  function fillGroup(group, list, featured) {
    group.hidden = list.length === 0;
    group.querySelector('.grid').innerHTML = list.map(function (p) { return card(p, featured); }).join('');
  }

  // ---------- Product page ----------

  function renderProduct() {
    var box = document.getElementById('product');
    var id = new URLSearchParams(window.location.search).get('id');

    loadProducts().then(function (list) {
      var product = list.find(function (p) { return p.id === id; });
      if (!product) {
        box.innerHTML = '<div class="product-hero"><a class="back" href="lab.html">← ' + escapeHtml(t('product.back')) + '</a>' +
          '<p class="empty">' + escapeHtml(t('product.notFound')) + '</p></div>';
        return;
      }
      document.title = localized(product.name) + ' — Eddy Kentsa';
      var isLab = product.section === 'season1' || product.section === 'season2';
      var back = isLab
        ? '<a class="back" href="lab.html">← ' + escapeHtml(t('product.back')) + '</a>'
        : '<a class="back" href="index.html#work">← ' + escapeHtml(t('product.backHome')) + '</a>';

      var milestones = MILESTONES.map(function (m) {
        var done = product.milestones[m];
        return '<li class="' + (done ? 'is-done' : '') + '"><span class="milestones__mark" aria-hidden="true">' + (done ? '✓' : '') + '</span>' +
          escapeHtml(t('milestone.' + m)) + '<span class="sr-only"> — ' + escapeHtml(t(done ? 'milestone.done' : 'milestone.todo')) + '</span></li>';
      }).join('');

      var links = [];
      if (product.github) links.push('<a class="link-arrow" href="' + escapeHtml(product.github) + '" target="_blank" rel="noopener">' + escapeHtml(t('product.github')) + ' ↗</a>');
      if (product.demo) links.push('<a class="link-arrow" href="' + escapeHtml(product.demo) + '" target="_blank" rel="noopener">' + escapeHtml(t('product.demo')) + ' ↗</a>');
      var linksHtml = links.length
        ? links.join('<br>')
        : '<p class="note">' + escapeHtml(product.privateNote ? localized(product.privateNote) : t('product.noLinks')) + '</p>';

      var story = (product.caseStudy || []).map(function (part) {
        return '<section><h2>' + escapeHtml(localized(part.title)) + '</h2>' +
          localized(part.body).map(function (p) { return '<p>' + escapeHtml(p) + '</p>'; }).join('') + '</section>';
      }).join('');

      var journal = (product.journal || []).length
        ? product.journal.map(function (entry) {
            return '<section><p class="note">' + escapeHtml(entry.date) + '</p><h2>' + escapeHtml(localized(entry.title)) + '</h2><p>' + escapeHtml(localized(entry.text)) + '</p></section>';
          }).join('')
        : (product.caseStudy ? '' : '<section><h2>' + escapeHtml(t('product.journal')) + '</h2><p class="muted">' + escapeHtml(t('product.noJournal')) + '</p></section>');

      var meta = '<div><dt>' + escapeHtml(t('product.status')) + '</dt><dd>' + statusBadge(product) + '</dd></div>' +
        '<div><dt>' + escapeHtml(t('product.category')) + '</dt><dd>' + escapeHtml(localized(product.category)) + '</dd></div>' +
        (product.priority ? '<div><dt>' + escapeHtml(t('card.priority')) + '</dt><dd>' + escapeHtml(product.priority) + '</dd></div>' : '') +
        (product.period ? '<div><dt>' + escapeHtml(t('product.period')) + '</dt><dd>' + escapeHtml(localized(product.period)) + '</dd></div>' : '') +
        (product.mvpEstimate ? '<div><dt>' + escapeHtml(t('card.mvp')) + '</dt><dd>' + escapeHtml(product.mvpEstimate) + '</dd></div>' : '');

      box.innerHTML =
        '<header class="product-hero">' + back +
          '<p class="eyebrow">' + escapeHtml(localized(product.category)) + '</p>' +
          '<h1 class="display">' + escapeHtml(localized(product.name)) + '</h1>' +
          '<p class="lead">' + escapeHtml(localized(product.tagline)) + '</p>' +
        '</header>' +
        '<div class="product-layout">' +
          '<div class="story">' +
            '<section><p class="lead lead--strong">' + escapeHtml(localized(product.description)) + '</p></section>' +
            story + journal +
          '</div>' +
          '<aside class="product-aside">' +
            '<div class="panel"><dl class="meta">' + meta + '</dl></div>' +
            '<div class="panel" data-status="' + product.status + '"><p class="panel__title">' + escapeHtml(t('product.milestones')) + '</p>' +
              progressBar(product) + '<ul class="milestones">' + milestones + '</ul></div>' +
            '<div class="panel"><p class="panel__title">' + escapeHtml(t('product.skills')) + '</p><ul class="chips">' +
              product.skills.map(function (s) { return '<li class="chip">' + escapeHtml(s) + '</li>'; }).join('') + '</ul></div>' +
            '<div class="panel"><p class="panel__title">' + escapeHtml(t('product.links')) + '</p>' + linksHtml + '</div>' +
          '</aside>' +
        '</div>';
    }).catch(function () { showLoadError(box); });
  }

  // ---------- Page chrome ----------

  function renderPage() {
    applyTranslations();
    if (page === 'home') renderHome();
    if (page === 'lab') renderLab();
    if (page === 'product') renderProduct();
  }

  document.getElementById('lang-toggle').addEventListener('click', function () {
    localStorage.setItem('lang', getLanguage() === 'fr' ? 'en' : 'fr');
    renderPage();
  });

  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  });

  var burger = document.getElementById('nav-burger');
  var panel = document.getElementById('nav-panel');
  burger.addEventListener('click', function () {
    var open = panel.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', String(open));
  });
  panel.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      panel.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // Fade-in on scroll.
  var observer = 'IntersectionObserver' in window
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 })
    : null;

  function observeReveals() {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach(function (el) {
      if (observer) observer.observe(el);
      else el.classList.add('is-visible');
    });
  }

  renderPage();
  observeReveals();
})();
