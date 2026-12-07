// Interface texts in English and French, and language handling.
// Static elements use data-i18n="key" (text) or data-i18n-attr="attribute:key" (attributes).

var I18N = {
  en: {
    'nav.langCode': 'FR',
    'proof.users.value': '7,500',
    'level.none': 'Not yet',
    'level.review': 'I want to review it',
    'level.explain': 'I can explain it',
    'level.live': 'I live it out',
    'work.visual': 'The four levels a member can choose for each module',
    'contact.linkedin': 'LinkedIn',
    'meta.title': 'Eddy Kentsa — AI Product Builder',
    'meta.description': 'I help complex organizations adopt new technology, and I build AI products to understand what I deploy.',
    'nav.work': 'Work',
    'nav.lab': 'AI Product Lab',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.skip': 'Skip to content',
    'nav.menu': 'Menu',
    'nav.theme': 'Switch theme',
    'nav.language': 'Lire en français',

    'hero.eyebrow': 'AI Product Builder',
    'hero.title': 'I make new technology land in complex organizations.',
    'hero.lead': 'And I build AI products myself, to understand from the inside what I deploy.',
    'hero.cta.work': 'See my work',
    'hero.cta.contact': 'Get in touch',

    'proof.users': 'users onboarded',
    'proof.users.detail': 'platform rollout at Arval (BNP Paribas)',
    'proof.countries': 'countries',
    'proof.countries.detail': 'in the same rollout',
    'proof.shipped': 'app in use',
    'proof.shipped.detail': 'tested with real users',
    'proof.lab': 'AI products',
    'proof.lab.detail': 'on the lab roadmap',

    'work.title': 'Selected work',
    'work.lead': 'Built, deployed and improved with real users.',
    'work.read': 'Read the case study',

    'lab.title': 'AI Product Lab',
    'lab.tagline': 'Build. Learn. Explore.',
    'lab.lead': 'An independent AI product lab exploring the intersection of artificial intelligence, engineering, creativity, business strategy and entrepreneurship.',
    'lab.featured': 'Featured',
    'lab.season1': 'Season 1 — Priority projects',
    'lab.season2': 'Season 2 — Future experiments',
    'lab.seeAll': 'See all 12 products',
    'lab.filter': 'Filter by status',
    'lab.all': 'All',
    'lab.empty': 'No product with this status yet.',

    'about.title': 'About',
    'about.p1': 'I lead IT transformation at Safran Aircraft Engines, after rolling out a platform to 7,500 users in 30 countries at Arval (BNP Paribas).',
    'about.p2': 'My background blends engineering, industry and digital transformation, with one common thread: getting new tools adopted in complex organizations.',
    'about.p3': 'I am currently enrolled in INSEAD’s Global Executive MBA, and I build AI application prototypes to learn how to build and evaluate them.',
    'about.looking': 'I am looking for a role or an engagement in an AI startup, at the crossroads of customer deployment, adoption and business development.',

    'contact.title': 'Let’s talk',
    'contact.lead': 'A role, a mission, a product to deploy? Write to me.',
    'contact.email': 'Send an e-mail',
    'contact.github': 'All my code on GitHub',

    'footer.built': 'Designed and built with Claude Code.',
    'footer.blog': 'Old blog (FR)',

    'card.priority': 'Priority',
    'card.progress': 'Progress',
    'card.details': 'Details',
    'card.mvp': 'Estimated MVP',

    'product.back': 'Back to the lab',
    'product.backHome': 'Back to home',
    'product.status': 'Status',
    'product.category': 'Category',
    'product.period': 'Period',
    'product.skills': 'Skills',
    'product.milestones': 'Milestones',
    'product.links': 'Links',
    'product.github': 'GitHub repository',
    'product.demo': 'Live demo',
    'product.noLinks': 'No public repository or demo yet.',
    'product.journal': 'Engineering journal',
    'product.noJournal': 'No entry yet: this product has not started.',
    'product.notFound': 'This product does not exist.',
    'product.loadError': 'The products could not be loaded.',

    'milestone.spec': 'Specification',
    'milestone.prototype': 'Prototype',
    'milestone.mvp': 'MVP',
    'milestone.deployed': 'Deployed',
    'milestone.userTested': 'Tested with users',
    'milestone.done': 'done',
    'milestone.todo': 'to do',

    'status.backlog': 'Backlog',
    'status.planned': 'Planned',
    'status.in-development': 'In Development',
    'status.prototype': 'Prototype',
    'status.mvp-released': 'MVP Released',
    'status.live': 'Live',
    'status.archived': 'Archived'
  },

  fr: {
    'nav.langCode': 'EN',
    'proof.users.value': '7 500',
    'level.none': 'Pas encore suivi',
    'level.review': 'Je veux revoir',
    'level.explain': 'Je peux l’expliquer',
    'level.live': 'Je le mets en pratique',
    'work.visual': 'Les quatre niveaux qu’un membre peut choisir pour chaque module',
    'contact.linkedin': 'LinkedIn',
    'meta.title': 'Eddy Kentsa — Créateur d’applications avec l’IA',
    'meta.description': 'Je fais adopter la technologie dans des organisations complexes, et je construis des produits IA pour comprendre ce que je déploie.',
    'nav.work': 'Réalisation',
    'nav.lab': 'AI Product Lab',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'nav.skip': 'Aller au contenu',
    'nav.menu': 'Menu',
    'nav.theme': 'Changer de thème',
    'nav.language': 'Read in English',

    'hero.eyebrow': 'Créateur d’applications avec l’IA',
    'hero.title': 'Je fais adopter les nouvelles technologies dans des organisations complexes.',
    'hero.lead': 'Et je construis moi-même des produits IA, pour comprendre de l’intérieur ce que je déploie.',
    'hero.cta.work': 'Voir mon travail',
    'hero.cta.contact': 'Me contacter',

    'proof.users': 'utilisateurs embarqués',
    'proof.users.detail': 'déploiement d’une plateforme chez Arval (BNP Paribas)',
    'proof.countries': 'pays',
    'proof.countries.detail': 'dans ce même déploiement',
    'proof.shipped': 'appli en service',
    'proof.shipped.detail': 'testée avec de vrais utilisateurs',
    'proof.lab': 'produits IA',
    'proof.lab.detail': 'sur la feuille de route du lab',

    'work.title': 'Réalisation',
    'work.lead': 'Construite, déployée et améliorée avec de vrais utilisateurs.',
    'work.read': 'Lire l’étude de cas',

    'lab.title': 'AI Product Lab',
    'lab.tagline': 'Construire. Apprendre. Explorer.',
    'lab.lead': 'Un laboratoire indépendant de produits IA, au croisement de l’intelligence artificielle, de l’ingénierie, de la créativité, de la stratégie et de l’entrepreneuriat.',
    'lab.featured': 'À la une',
    'lab.season1': 'Saison 1 — Projets prioritaires',
    'lab.season2': 'Saison 2 — Expériences à venir',
    'lab.seeAll': 'Voir les 12 produits',
    'lab.filter': 'Filtrer par statut',
    'lab.all': 'Tous',
    'lab.empty': 'Aucun produit avec ce statut pour l’instant.',

    'about.title': 'À propos',
    'about.p1': 'Je pilote la transformation IT chez Safran Aircraft Engines, après avoir mené chez Arval (BNP Paribas) le déploiement d’une plateforme auprès de 7 500 utilisateurs dans 30 pays.',
    'about.p2': 'Mon parcours mêle ingénierie, industrie et transformation numérique, avec un fil rouge : faire adopter de nouveaux outils dans des organisations complexes.',
    'about.p3': 'Je suis actuellement le Global Executive MBA de l’INSEAD, et je développe des prototypes d’applications IA pour apprendre à les construire et à les évaluer.',
    'about.looking': 'Je cherche un poste ou une mission dans une startup IA, à la croisée du déploiement client, de l’adoption et du développement commercial.',

    'contact.title': 'Parlons-en',
    'contact.lead': 'Un poste, une mission, un produit à déployer ? Écrivez-moi.',
    'contact.email': 'M’écrire un e-mail',
    'contact.github': 'Tout mon code sur GitHub',

    'footer.built': 'Conçu et construit avec Claude Code.',
    'footer.blog': 'Ancien blog',

    'card.priority': 'Priorité',
    'card.progress': 'Avancement',
    'card.details': 'Détails',
    'card.mvp': 'MVP estimé',

    'product.back': 'Retour au lab',
    'product.backHome': 'Retour à l’accueil',
    'product.status': 'Statut',
    'product.category': 'Catégorie',
    'product.period': 'Période',
    'product.skills': 'Compétences',
    'product.milestones': 'Étapes',
    'product.links': 'Liens',
    'product.github': 'Dépôt GitHub',
    'product.demo': 'Démo en ligne',
    'product.noLinks': 'Pas encore de dépôt public ni de démo.',
    'product.journal': 'Journal de bord',
    'product.noJournal': 'Aucune entrée : ce produit n’a pas encore commencé.',
    'product.notFound': 'Ce produit n’existe pas.',
    'product.loadError': 'Impossible de charger les produits.',

    'milestone.spec': 'Spécification',
    'milestone.prototype': 'Prototype',
    'milestone.mvp': 'MVP',
    'milestone.deployed': 'Déployé',
    'milestone.userTested': 'Testé avec des utilisateurs',
    'milestone.done': 'fait',
    'milestone.todo': 'à faire',

    'status.backlog': 'Idée',
    'status.planned': 'Planifié',
    'status.in-development': 'En développement',
    'status.prototype': 'Prototype',
    'status.mvp-released': 'MVP publié',
    'status.live': 'En production',
    'status.archived': 'Archivé'
  }
};

var STATUSES = ['backlog', 'planned', 'in-development', 'prototype', 'mvp-released', 'live', 'archived'];
var MILESTONES = ['spec', 'prototype', 'mvp', 'deployed', 'userTested'];

function getLanguage() {
  var saved = localStorage.getItem('lang');
  if (saved === 'en' || saved === 'fr') return saved;
  return (navigator.language || '').toLowerCase().indexOf('fr') === 0 ? 'fr' : 'en';
}

function t(key) {
  var lang = getLanguage();
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

// Picks the right language in a { en, fr } value; plain strings are returned as they are.
function localized(value) {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value[getLanguage()] || value.en;
  }
  return value;
}

function applyTranslations() {
  document.documentElement.lang = getLanguage();
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
    el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
      var parts = pair.split(':');
      el.setAttribute(parts[0].trim(), t(parts[1].trim()));
    });
  });
  var title = document.querySelector('[data-i18n-title]');
  if (title) document.title = t(title.getAttribute('data-i18n-title'));
}
