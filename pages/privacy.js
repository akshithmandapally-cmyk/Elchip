/* ─── pages/privacy.js — Privacy Policy Page ────────────────────────────
   Security: Static semantic content, safe DOM creation.
   ────────────────────────────────────────────────────────────────────────── */

window.renderPrivacy = function(container) {
  const frag = document.createDocumentFragment();

  const header = document.createElement('section');
  header.className = 'page-header';
  const headerContainer = document.createElement('div');
  headerContainer.className = 'container';

  const h1 = document.createElement('h1');
  h1.textContent = 'Privacy policy';

  const sub = document.createElement('p');
  sub.textContent = 'Data collection, storage, and security practices for the ELCHIP platform. Effective September 8, 2026.';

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
      title: '1. Overview',
      text: 'ELCHIP is an educational and technical reference platform for semiconductor manufacturing and inspection. We minimize data collection and do not sell personal information or use third-party advertising trackers.'
    },
    {
      title: '2. Information collected',
      text: 'When you submit an engineering career application or contact request, we collect only the fields you provide (such as name, email address, phone number, and uploaded resume) to evaluate your inquiry.'
    },
    {
      title: '3. Security practices',
      text: 'The platform enforces strict Content Security Policy headers, avoids inline script execution, and uses safe DOM rendering to protect against cross-site scripting.'
    },
    {
      title: '4. Contact',
      text: 'Questions regarding this privacy policy may be directed to akshith.mandapally@gmail.com.'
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
