/* ─── pages/connect.js — Resources & Contact Pages ───────────────────────
   Security: All dynamic text set via textContent only.
   ────────────────────────────────────────────────────────────────────────── */

window.renderResources = function(container) {
  const glossary = window.SEMI_DATA?.glossary || [];
  const frag = document.createDocumentFragment();

  const header = document.createElement('section');
  header.className = 'page-header';
  const headerContainer = document.createElement('div');
  headerContainer.className = 'container';

  const h1 = document.createElement('h1');
  h1.textContent = 'Technical resources and glossary';

  const sub = document.createElement('p');
  sub.textContent = 'Standard semiconductor manufacturing terminology, industry reference links, and technical contact details.';

  headerContainer.append(h1, sub);
  header.appendChild(headerContainer);
  frag.appendChild(header);

  const mainSec = document.createElement('section');
  mainSec.className = 'section';
  const mainContainer = document.createElement('div');
  mainContainer.className = 'container';

  const h2 = document.createElement('h2');
  h2.className = 'section-title';
  h2.textContent = 'Semiconductor glossary';
  h2.style.marginBottom = '16px';

  const grid = document.createElement('div');
  grid.className = 'flow-steps-grid';
  grid.style.marginBottom = '48px';

  glossary.forEach(item => {
    const card = document.createElement('div');
    card.className = 'flow-step-item';

    const term = document.createElement('h3');
    term.className = 'flow-step-title';
    term.textContent = item.term;

    const def = document.createElement('p');
    def.textContent = item.definition;
    def.style.fontSize = '0.9375rem';

    card.append(term, def);
    grid.appendChild(card);
  });

  const contactH2 = document.createElement('h2');
  contactH2.className = 'section-title';
  contactH2.textContent = 'Technical contact';
  contactH2.style.marginBottom = '16px';

  const contactCard = document.createElement('div');
  contactCard.className = 'legal-card';
  const contactP = document.createElement('p');
  contactP.textContent = 'For technical corrections, documentation inquiries, or collaboration requests, visit the ';
  const contactA = document.createElement('a');
  contactA.href = '#/connect';
  contactA.textContent = 'Contact page';
  contactP.append(contactA, document.createTextNode('.'));
  contactCard.appendChild(contactP);

  mainContainer.append(h2, grid, contactH2, contactCard);
  mainSec.appendChild(mainContainer);
  frag.appendChild(mainSec);
  frag.appendChild(window._buildFooter());
  container.appendChild(frag);
};

window.renderConnect = function(container) {
  const frag = document.createDocumentFragment();

  const header = document.createElement('section');
  header.className = 'page-header';
  const headerContainer = document.createElement('div');
  headerContainer.className = 'container';

  const h1 = document.createElement('h1');
  h1.textContent = 'Contact';

  const sub = document.createElement('p');
  sub.textContent = 'Direct channels for engineering documentation inquiries, repository contributions, and team correspondence.';

  headerContainer.append(h1, sub);
  header.appendChild(headerContainer);
  frag.appendChild(header);

  const mainSec = document.createElement('section');
  mainSec.className = 'section';
  const mainContainer = document.createElement('div');
  mainContainer.className = 'container';

  const h2 = document.createElement('h2');
  h2.className = 'section-title';
  h2.textContent = 'Communication channels';
  h2.style.marginBottom = '16px';

  const grid = document.createElement('div');
  grid.className = 'companies-grid';

  [
    {
      title: 'Email',
      val: 'akshith.mandapally@gmail.com',
      href: 'mailto:akshith.mandapally@gmail.com',
      external: false
    },
    {
      title: 'GitHub',
      val: 'github.com/akshithmandapally-cmyk',
      href: 'https://github.com/akshithmandapally-cmyk',
      external: true
    },
    {
      title: 'LinkedIn',
      val: 'linkedin.com/in/akshith-mandapally',
      href: 'https://www.linkedin.com',
      external: true
    }
  ].forEach(item => {
    const card = document.createElement('div');
    card.className = 'company-card';

    const title = document.createElement('h3');
    title.className = 'company-card-name';
    title.textContent = item.title;

    const link = document.createElement('a');
    link.href = item.href;
    link.textContent = item.val;
    if (item.external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }

    card.append(title, link);
    grid.appendChild(card);
  });

  mainContainer.append(h2, grid);
  mainSec.appendChild(mainContainer);
  frag.appendChild(mainSec);
  frag.appendChild(window._buildFooter());
  container.appendChild(frag);
};
