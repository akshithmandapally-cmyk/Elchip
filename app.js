/* ─── app.js — Hash Router, Navigation, Search, Metadata, Footer ───────────
   Security:
   - All dynamic text rendered via textContent (no innerHTML/outerHTML)
   - SVGs constructed via DOMParser
   - Event listeners used instead of inline handlers
   ────────────────────────────────────────────────────────────────────────── */

(function() {
  'use strict';

  /* ─── ROUTER ────────────────────────────────────────────────────────── */
  const routes = {
    '/':             () => window.renderHome(getApp()),
    '/process-flow': () => {
      window.renderHome(getApp());
      requestAnimationFrame(() => {
        const el = document.getElementById('process-flow');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    },
    '/process/:slug': (params) => window.renderProcess(getApp(), params.slug),
    '/tools':         () => window.renderToolsList(getApp()),
    '/tool/:slug':    (params) => window.renderTool(getApp(), params.slug),
    '/companies':     () => window.renderCompanies(getApp()),
    '/careers':       () => window.renderCareers(getApp()),
    '/careers/:slug': (params) => window.renderJobDetail(getApp(), params.slug),
    '/resources':     () => window.renderResources(getApp()),
    '/signin':        () => window.renderSignIn(getApp()),
    '/signup':        () => window.renderSignUp(getApp()),
    '/auth':          () => window.renderSignIn(getApp()),
    '/team':          () => window.renderCareers(getApp()),
    '/connect':       () => window.renderConnect(getApp()),
    '/privacy':       () => window.renderPrivacy(getApp()),
    '/terms':         () => window.renderTerms(getApp()),
    '/dashboard':     () => (window.renderDashboard ? window.renderDashboard(getApp()) : window.renderHome(getApp()))
  };

  function getApp() {
    const app = document.getElementById('app');
    app.replaceChildren();
    return app;
  }

  function matchRoute(hash) {
    const path = (hash.replace(/^#/, '') || '/').split('?')[0];

    for (const pattern in routes) {
      if (pattern === path) {
        return { handler: routes[pattern], params: {} };
      }
      const patternParts = pattern.split('/');
      const pathParts = path.split('/');
      if (patternParts.length !== pathParts.length) continue;

      const params = {};
      let matched = true;
      for (let i = 0; i < patternParts.length; i++) {
        if (patternParts[i].startsWith(':')) {
          params[patternParts[i].slice(1)] = decodeURIComponent(pathParts[i]);
        } else if (patternParts[i] !== pathParts[i]) {
          matched = false;
          break;
        }
      }
      if (matched) return { handler: routes[pattern], params };
    }
    return null;
  }

  /* ─── DYNAMIC PAGE TITLE & META DESCRIPTION ─────────────────────────── */
  function updatePageMetadata(hash) {
    const cleanPath = (hash.replace(/^#/, '') || '/').split('?')[0];
    const metaMap = {
      '/': {
        title: 'ELCHIP — Semiconductor Manufacturing and Inspection Platform',
        desc: 'Technical reference for semiconductor IC fabrication: 13 manufacturing steps, metrology and inspection tools, and global foundries.'
      },
      '/process-flow': {
        title: 'Manufacturing Process | ELCHIP',
        desc: 'Explore all 13 phases of semiconductor IC fabrication from silicon wafer preparation to final package reliability testing.'
      },
      '/tools': {
        title: 'Inspection and Metrology Tools | ELCHIP',
        desc: 'Optical, electron-beam, atomic force, Raman, and X-ray inspection instruments used in semiconductor fabs.'
      },
      '/companies': {
        title: 'Foundries and Equipment Suppliers | ELCHIP',
        desc: 'Directory of global semiconductor foundries, IDMs, and capital equipment manufacturers.'
      },
      '/careers': {
        title: 'Careers | ELCHIP',
        desc: 'Open engineering roles in wafer fabrication, metrology systems, plasma etch, and IC test engineering.'
      },
      '/resources': {
        title: 'Technical Resources and Glossary | ELCHIP',
        desc: 'Semiconductor engineering glossary, reference standards, and technical contact information.'
      },
      '/signin': {
        title: 'Sign in | ELCHIP',
        desc: 'Sign in to your ELCHIP engineering account.'
      },
      '/signup': {
        title: 'Sign up | ELCHIP',
        desc: 'Create an ELCHIP account to access semiconductor manufacturing references.'
      },
      '/connect': {
        title: 'Contact | ELCHIP',
        desc: 'Contact the ELCHIP semiconductor engineering documentation team.'
      },
      '/privacy': {
        title: 'Privacy Policy | ELCHIP',
        desc: 'Privacy policy and data handling practices for the ELCHIP platform.'
      },
      '/terms': {
        title: 'Terms and Conditions | ELCHIP',
        desc: 'Terms and conditions for using the ELCHIP educational and technical reference platform.'
      }
    };

    let pageTitle = 'ELCHIP — Semiconductor Manufacturing and Inspection Platform';
    let pageDesc = 'Technical reference for semiconductor IC fabrication, inspection tools, and industry suppliers.';

    if (metaMap[cleanPath]) {
      pageTitle = metaMap[cleanPath].title;
      pageDesc = metaMap[cleanPath].desc;
    } else if (cleanPath.startsWith('/process/')) {
      const slug = cleanPath.replace('/process/', '');
      const step = window.SEMI_DATA?.steps?.find(s => s.slug === slug);
      if (step) {
        pageTitle = `${step.title} | ELCHIP`;
        pageDesc = step.shortDesc;
      }
    } else if (cleanPath.startsWith('/tool/')) {
      const slug = cleanPath.replace('/tool/', '');
      const tool = window.SEMI_DATA?.tools?.find(t => t.slug === slug);
      if (tool) {
        pageTitle = `${tool.name} | ELCHIP`;
        pageDesc = tool.whatItIs;
      }
    } else if (cleanPath.startsWith('/careers/')) {
      const slug = cleanPath.replace('/careers/', '');
      const job = window.SEMI_DATA?.careers?.find(j => j.slug === slug);
      if (job) {
        pageTitle = `${job.title} — Careers | ELCHIP`;
        pageDesc = job.summary;
      }
    }

    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', pageDesc);
    }
  }

  function navigate() {
    const hash = window.location.hash || '#/';
    window.scrollTo({ top: 0, behavior: 'instant' });
    updatePageMetadata(hash);

    const match = matchRoute(hash);
    if (match) {
      match.handler(match.params);
    } else {
      render404Page(getApp());
    }

    updateNavActive(hash);
  }

  window.addEventListener('hashchange', navigate);
  window.addEventListener('load', navigate);

  /* ─── NAVIGATION BAR (ti.com style) ─────────────────────────────────── */
  const navItems = [
    { label: 'Manufacturing Process', href: '#/process-flow' },
    { label: 'Inspection Tools', href: '#/tools' },
    { label: 'Companies', href: '#/companies' },
    { label: 'Careers', href: '#/careers' },
    { label: 'Resources', href: '#/resources' }
  ];

  function buildNav() {
    const shell = document.getElementById('nav-shell');
    if (!shell) return;
    shell.replaceChildren();

    const navBar = document.createElement('nav');
    navBar.className = 'nav-bar';
    navBar.setAttribute('aria-label', 'Main navigation');

    // Left: Logo + Nav Links
    const navLeft = document.createElement('div');
    navLeft.className = 'nav-left';

    const logo = document.createElement('a');
    logo.className = 'nav-logo';
    logo.href = '#/';
    logo.setAttribute('aria-label', 'ELCHIP home');

    const logoMark = document.createElement('span');
    logoMark.className = 'nav-logo-mark';
    logoMark.setAttribute('aria-hidden', 'true');
    logoMark.textContent = 'E';

    const logoText = document.createElement('span');
    logoText.textContent = 'ELCHIP';

    logo.append(logoMark, logoText);
    navLeft.appendChild(logo);

    const ul = document.createElement('ul');
    ul.className = 'nav-links';

    navItems.forEach(item => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = item.href;
      a.textContent = item.label;
      a.setAttribute('data-href', item.href);
      li.appendChild(a);
      ul.appendChild(li);
    });

    navLeft.appendChild(ul);
    navBar.appendChild(navLeft);

    // Right: Search icon + Sign in link + Sign up button + Mobile hamburger
    const navActions = document.createElement('div');
    navActions.className = 'nav-actions';

    const searchBtn = document.createElement('button');
    searchBtn.type = 'button';
    searchBtn.className = 'nav-search-btn';
    searchBtn.setAttribute('aria-label', 'Search platform');
    searchBtn.title = 'Search (Ctrl+K)';
    const searchSvg = new DOMParser().parseFromString(
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>',
      'image/svg+xml'
    );
    searchBtn.appendChild(document.importNode(searchSvg.documentElement, true));
    searchBtn.addEventListener('click', openSearchModal);

    const signInLink = document.createElement('a');
    signInLink.className = 'nav-signin-link';
    signInLink.href = '#/signin';
    signInLink.textContent = 'Sign in';

    const signUpBtn = document.createElement('a');
    signUpBtn.className = 'btn btn-primary btn-sm nav-signup-btn';
    signUpBtn.href = '#/signup';
    signUpBtn.textContent = 'Sign up';

    const hamburger = document.createElement('button');
    hamburger.type = 'button';
    hamburger.className = 'hamburger';
    hamburger.id = 'hamburger';
    hamburger.setAttribute('aria-label', 'Toggle navigation menu');
    hamburger.setAttribute('aria-expanded', 'false');
    for (let i = 0; i < 3; i++) {
      hamburger.appendChild(document.createElement('span'));
    }

    navActions.append(searchBtn, signInLink, signUpBtn, hamburger);
    navBar.appendChild(navActions);
    shell.appendChild(navBar);

    // Mobile drawer
    const mobileNav = document.createElement('div');
    mobileNav.className = 'mobile-nav';
    mobileNav.id = 'mobile-nav';

    const mobileList = document.createElement('ul');
    mobileList.className = 'mobile-nav-list';
    navItems.forEach(item => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = item.href;
      a.textContent = item.label;
      a.setAttribute('data-href', item.href);
      a.addEventListener('click', () => closeMobileNav());
      li.appendChild(a);
      mobileList.appendChild(li);
    });

    const mobileAuth = document.createElement('div');
    mobileAuth.className = 'mobile-nav-auth';

    const mSignIn = document.createElement('a');
    mSignIn.className = 'btn btn-secondary btn-sm';
    mSignIn.href = '#/signin';
    mSignIn.textContent = 'Sign in';
    mSignIn.addEventListener('click', () => closeMobileNav());

    const mSignUp = document.createElement('a');
    mSignUp.className = 'btn btn-primary btn-sm';
    mSignUp.href = '#/signup';
    mSignUp.textContent = 'Sign up';
    mSignUp.addEventListener('click', () => closeMobileNav());

    mobileAuth.append(mSignIn, mSignUp);
    mobileNav.append(mobileList, mobileAuth);
    shell.appendChild(mobileNav);

    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    function closeMobileNav() {
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }

    updateNavActive(window.location.hash || '#/');
  }

  function updateNavActive(hash) {
    const cleanPath = (hash.replace(/^#/, '') || '/').split('?')[0];
    document.querySelectorAll('.nav-links a, .mobile-nav-list a').forEach(a => {
      const href = a.getAttribute('data-href') || '';
      const target = href.replace(/^#/, '');
      const isActive =
        (target === '#/process-flow'.replace(/^#/, '') && (cleanPath === '/process-flow' || cleanPath.startsWith('/process/'))) ||
        (target === '/tools' && (cleanPath === '/tools' || cleanPath.startsWith('/tool/'))) ||
        (target === '/careers' && (cleanPath === '/careers' || cleanPath.startsWith('/careers/'))) ||
        (cleanPath === target);
      a.classList.toggle('active', isActive);
    });
  }

  /* ─── SEARCH MODAL ──────────────────────────────────────────────────── */
  let searchOverlayEl = null;

  function buildSearchModal() {
    if (searchOverlayEl) return searchOverlayEl;

    const overlay = document.createElement('div');
    overlay.className = 'search-overlay';
    overlay.id = 'search-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'Search ELCHIP');

    const modal = document.createElement('div');
    modal.className = 'search-modal';

    const header = document.createElement('div');
    header.className = 'search-modal-header';

    const input = document.createElement('input');
    input.type = 'search';
    input.className = 'search-modal-input';
    input.id = 'search-modal-input';
    input.placeholder = 'Search manufacturing steps, inspection tools, companies, or careers';
    input.setAttribute('aria-label', 'Search manufacturing steps, inspection tools, companies, or careers');

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'search-modal-close';
    closeBtn.textContent = 'Esc';
    closeBtn.addEventListener('click', closeSearchModal);

    header.append(input, closeBtn);

    const resultsList = document.createElement('div');
    resultsList.className = 'search-results-list';
    resultsList.id = 'search-results-list';

    modal.append(header, resultsList);
    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeSearchModal();
    });

    input.addEventListener('input', () => {
      renderSearchResults(input.value, resultsList);
    });

    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape' && overlay.classList.contains('open')) {
        closeSearchModal();
      }
    });

    searchOverlayEl = overlay;
    return overlay;
  }

  function openSearchModal() {
    const overlay = buildSearchModal();
    overlay.classList.add('open');
    const input = document.getElementById('search-modal-input');
    const resultsList = document.getElementById('search-results-list');
    input.value = '';
    renderSearchResults('', resultsList);
    setTimeout(() => input.focus(), 20);
  }

  function closeSearchModal() {
    if (searchOverlayEl) {
      searchOverlayEl.classList.remove('open');
    }
  }

  function renderSearchResults(rawQuery, container) {
    container.replaceChildren();
    const q = rawQuery.trim().toLowerCase();
    const data = window.SEMI_DATA;
    const matches = [];

    if (!q) {
      const hint = document.createElement('p');
      hint.style.cssText = 'padding:16px; font-size:0.875rem; color:var(--text-muted);';
      hint.textContent = 'Type a keyword such as Photolithography, CD-SEM, ASML, or Engineer.';
      container.appendChild(hint);
      return;
    }

    (data.steps || []).forEach(s => {
      if (s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q)) {
        matches.push({ title: `Step ${s.stepNumber}: ${s.title}`, sub: s.shortDesc, type: 'Process', href: `#/process/${s.slug}` });
      }
    });

    (data.tools || []).forEach(t => {
      if (t.name.toLowerCase().includes(q) || t.fullName.toLowerCase().includes(q) || t.whatItIs.toLowerCase().includes(q)) {
        matches.push({ title: t.name, sub: t.category, type: 'Tool', href: `#/tool/${t.slug}` });
      }
    });

    [...(data.companies?.foundries || []), ...(data.companies?.equipment || [])].forEach(c => {
      if (c.name.toLowerCase().includes(q) || c.specialization.toLowerCase().includes(q)) {
        matches.push({ title: c.name, sub: `${c.country} — ${c.specialization}`, type: 'Company', href: '#/companies' });
      }
    });

    (data.careers || []).forEach(j => {
      if (j.title.toLowerCase().includes(q) || j.department.toLowerCase().includes(q) || j.location.toLowerCase().includes(q)) {
        matches.push({ title: j.title, sub: `${j.location} — ${j.type}`, type: 'Careers', href: `#/careers/${j.slug}` });
      }
    });

    if (matches.length === 0) {
      const empty = document.createElement('p');
      empty.style.cssText = 'padding:16px; font-size:0.875rem; color:var(--text-muted);';
      empty.textContent = 'No matching entries found.';
      container.appendChild(empty);
      return;
    }

    matches.slice(0, 12).forEach(m => {
      const item = document.createElement('a');
      item.className = 'search-result-item';
      item.href = m.href;
      item.addEventListener('click', closeSearchModal);

      const left = document.createElement('div');
      const title = document.createElement('div');
      title.className = 'search-result-title';
      title.textContent = m.title;
      const sub = document.createElement('div');
      sub.className = 'search-result-sub';
      sub.textContent = m.sub;
      left.append(title, sub);

      const type = document.createElement('span');
      type.className = 'search-result-type';
      type.textContent = m.type;

      item.append(left, type);
      container.appendChild(item);
    });
  }

  /* ─── 404 PAGE ──────────────────────────────────────────────────────── */
  function render404Page(container) {
    const section = document.createElement('section');
    section.className = 'section';

    const inner = document.createElement('div');
    inner.className = 'container';
    inner.style.maxWidth = '560px';

    const h1 = document.createElement('h1');
    h1.textContent = 'Page not found';
    h1.style.marginBottom = '12px';

    const p = document.createElement('p');
    p.textContent = 'The requested semiconductor manufacturing step, tool, or page does not exist.';
    p.style.marginBottom = '24px';

    const btn = document.createElement('a');
    btn.className = 'btn btn-primary';
    btn.href = '#/';
    btn.textContent = 'Return to home';

    inner.append(h1, p, btn);
    section.appendChild(inner);
    container.appendChild(section);
    container.appendChild(window._buildFooter());
  }

  /* ─── FOOTER (4 columns + social + legal) ───────────────────────────── */
  function buildFooter() {
    const footer = document.createElement('footer');
    footer.className = 'footer-shell';

    const container = document.createElement('div');
    container.className = 'container';

    const grid = document.createElement('div');
    grid.className = 'footer-grid';

    const columns = [
      {
        heading: 'Manufacturing',
        links: [
          ['Process Overview', '#/process-flow'],
          ['Wafer Preparation', '#/process/wafer-preparation'],
          ['Photolithography', '#/process/photolithography'],
          ['Etching & Deposition', '#/process/etching'],
          ['Packaging & Test', '#/process/packaging']
        ]
      },
      {
        heading: 'Inspection & Companies',
        links: [
          ['All Inspection Tools', '#/tools'],
          ['CD-SEM Microscopy', '#/tool/cd-sem'],
          ['White Light Interferometry', '#/tool/wli'],
          ['Foundries & Suppliers', '#/companies']
        ]
      },
      {
        heading: 'Careers & Account',
        links: [
          ['Open Positions', '#/careers'],
          ['Sign in', '#/signin'],
          ['Sign up', '#/signup'],
          ['Contact', '#/connect']
        ]
      },
      {
        heading: 'Resources',
        links: [
          ['Technical Glossary', '#/resources'],
          ['Privacy Policy', '#/privacy'],
          ['Terms and Conditions', '#/terms']
        ]
      }
    ];

    columns.forEach(col => {
      const colEl = document.createElement('div');
      const h = document.createElement('span');
      h.className = 'footer-heading';
      h.textContent = col.heading;

      const ul = document.createElement('ul');
      ul.className = 'footer-links';

      col.links.forEach(([label, href]) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = href;
        a.textContent = label;
        li.appendChild(a);
        ul.appendChild(li);
      });

      colEl.append(h, ul);
      grid.appendChild(colEl);
    });

    const bottom = document.createElement('div');
    bottom.className = 'footer-bottom';

    const copy = document.createElement('span');
    copy.textContent = '© 2026 ELCHIP. Semiconductor manufacturing and inspection reference.';

    const rightLinks = document.createElement('div');
    rightLinks.className = 'footer-legal-social';

    [
      ['GitHub', 'https://github.com/akshithmandapally-cmyk', true],
      ['LinkedIn', 'https://www.linkedin.com', true],
      ['Email', 'mailto:akshith.mandapally@gmail.com', false],
      ['Privacy', '#/privacy', false],
      ['Terms', '#/terms', false]
    ].forEach(([label, href, external]) => {
      const a = document.createElement('a');
      a.href = href;
      a.textContent = label;
      if (external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      rightLinks.appendChild(a);
    });

    bottom.append(copy, rightLinks);
    container.append(grid, bottom);
    footer.appendChild(container);
    return footer;
  }

  window._buildFooter = buildFooter;

  /* ─── INIT ──────────────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    buildNav();
  });

})();
