/* ─── pages/terms.js — Terms and Conditions Page ──────────────────────────
   Security: Static semantic content, safe DOM creation.
   ────────────────────────────────────────────────────────────────────────── */

window.renderTerms = function(container) {
  const frag = document.createDocumentFragment();

  const header = document.createElement('section');
  header.className = 'page-header';
  const headerContainer = document.createElement('div');
  headerContainer.className = 'container';

  const h1 = document.createElement('h1');
  h1.textContent = 'Terms and conditions';

  const sub = document.createElement('p');
  sub.textContent = 'Usage guidelines and disclaimers for the ELCHIP semiconductor reference platform. Effective September 8, 2026.';

  headerContainer.append(h1, sub);
  header.appendChild(headerContainer);
  frag.appendChild(header);

  const mainSec = document.createElement('section');
  mainSec.className = 'section';
  const mainContainer = document.createElement('div');
  mainContainer.className = 'container';
  mainContainer.style.maxWidth = '840px';

  const sections = [
    {
      title: '1. Acceptance of terms',
      text: 'By accessing ELCHIP, you agree to comply with these terms and conditions. If you do not agree, please discontinue use of the platform.'
    },
    {
      title: '2. Educational and reference purpose',
      text: 'All process specifications, metrology parameters, and equipment descriptions are provided for educational and technical reference. They do not constitute commercial fabrication guarantees.'
    },
    {
      title: '3. Intellectual property',
      text: 'Third-party corporate names, foundry marks, and equipment trademarks referenced on this site belong to their respective owners and are cited for technical identification.'
    },
    {
      title: '4. Limitation of liability',
      text: 'ELCHIP is provided as-is without warranties of any kind. Neither ELCHIP nor its contributors are liable for damages arising from the use of this reference material.'
    }
  ];

  sections.forEach(sec => {
    const card = document.createElement('div');
    card.className = 'legal-card';
    const h2 = document.createElement('h2');
    h2.textContent = sec.title;
    const p = document.createElement('p');
    p.textContent = sec.text;
    card.append(h2, p);
    mainContainer.appendChild(card);
  });

  mainSec.appendChild(mainContainer);
  frag.appendChild(mainSec);
  frag.appendChild(window._buildFooter());
  container.appendChild(frag);
};
