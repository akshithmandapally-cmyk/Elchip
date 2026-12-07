/* ─── pages/tool.js — Inspection Tools List & Detail Pages ────────────────
   Security: All dynamic text set via textContent only.
   ────────────────────────────────────────────────────────────────────────── */

window.renderToolsList = function(container) {
  const data = window.SEMI_DATA;
  const frag = document.createDocumentFragment();

  const header = document.createElement('section');
  header.className = 'page-header';
  const headerContainer = document.createElement('div');
  headerContainer.className = 'container';

  const h1 = document.createElement('h1');
  h1.textContent = 'Inspection and metrology tools';

  const sub = document.createElement('p');
  sub.textContent = 'Instruments used across semiconductor fabrication to measure film thickness, critical dimensions, surface topography, and internal package integrity.';

  headerContainer.append(h1, sub);
  header.appendChild(headerContainer);
  frag.appendChild(header);

  const mainSec = document.createElement('section');
  mainSec.className = 'section';
  const mainContainer = document.createElement('div');
  mainContainer.className = 'container';

  const categories = [
    { key: 'Optical Inspection Technology', label: 'Optical inspection technology' },
    { key: 'Charged Particle & Probe Microscopy', label: 'Charged particle and probe microscopy' },
    { key: 'Advanced Material & Structural Analysis', label: 'Material and structural analysis' }
  ];

  categories.forEach((cat, index) => {
    const block = document.createElement('div');
    block.style.marginBottom = index < categories.length - 1 ? '48px' : '0';

    const h2 = document.createElement('h2');
    h2.textContent = cat.label;
    h2.style.marginBottom = '16px';
    block.appendChild(h2);

    const grid = document.createElement('div');
    grid.className = 'tools-grid';

    (data.tools || []).filter(t => t.category === cat.key).forEach(tool => {
      grid.appendChild(buildToolCard(tool));
    });

    block.appendChild(grid);
    mainContainer.appendChild(block);
  });

  mainSec.appendChild(mainContainer);
  frag.appendChild(mainSec);
  frag.appendChild(window._buildFooter());
  container.appendChild(frag);
};

function buildToolCard(tool) {
  const card = document.createElement('a');
  card.className = 'tool-card';
  card.href = '#/tool/' + tool.slug;

  if (tool.image) {
    const imgWrap = document.createElement('div');
    imgWrap.className = 'tool-card-img-wrap';
    const img = document.createElement('img');
    img.className = 'tool-card-img';
    img.src = tool.image;
    img.alt = `${tool.name} schematic diagram`;
    img.loading = 'lazy';
    imgWrap.appendChild(img);
    card.appendChild(imgWrap);
  }

  const body = document.createElement('div');
  body.className = 'tool-card-body';

  const badge = document.createElement('span');
  badge.className = 'tool-card-badge';
  badge.textContent = tool.icon || 'Tool';

  const name = document.createElement('h3');
  name.className = 'tool-card-name';
  name.textContent = tool.name;

  const desc = document.createElement('p');
  desc.className = 'tool-card-desc';
  desc.textContent = tool.whatItIs;

  body.append(badge, name, desc);
  card.appendChild(body);
  return card;
}

window.renderTool = function(container, slug) {
  const data = window.SEMI_DATA;
  const tool = (data.tools || []).find(t => t.slug === slug);

  if (!tool) {
    const errSec = document.createElement('section');
    errSec.className = 'section';
    const errInner = document.createElement('div');
    errInner.className = 'container';
    const h1 = document.createElement('h1');
    h1.textContent = 'Inspection tool not found';
    const p = document.createElement('p');
    p.textContent = 'The requested metrology instrument could not be found.';
    p.style.margin = '12px 0 24px';
    const back = document.createElement('a');
    back.className = 'btn btn-primary';
    back.href = '#/tools';
    back.textContent = 'Return to inspection tools';
    errInner.append(h1, p, back);
    errSec.appendChild(errInner);
    container.appendChild(errSec);
    container.appendChild(window._buildFooter());
    return;
  }

  const toolIndex = data.tools.findIndex(t => t.slug === slug);
  const prevTool = toolIndex > 0 ? data.tools[toolIndex - 1] : null;
  const nextTool = toolIndex < data.tools.length - 1 ? data.tools[toolIndex + 1] : null;

  const frag = document.createDocumentFragment();

  /* ── HEADER ──────────────────────────────────────────────────────────── */
  const header = document.createElement('section');
  header.className = 'page-header';
  const headerContainer = document.createElement('div');
  headerContainer.className = 'container';

  const breadcrumb = document.createElement('nav');
  breadcrumb.className = 'breadcrumb';
  breadcrumb.setAttribute('aria-label', 'Breadcrumb');

  const homeLink = document.createElement('a');
  homeLink.href = '#/';
  homeLink.textContent = 'Home';
  const s1 = document.createElement('span');
  s1.textContent = '/';
  const toolsLink = document.createElement('a');
  toolsLink.href = '#/tools';
  toolsLink.textContent = 'Inspection Tools';
  const s2 = document.createElement('span');
  s2.textContent = '/';
  const cur = document.createElement('span');
  cur.textContent = tool.icon || tool.name;
  breadcrumb.append(homeLink, s1, toolsLink, s2, cur);

  const heroGrid = document.createElement('div');
  heroGrid.className = tool.image ? 'detail-hero-grid' : '';

  const left = document.createElement('div');
  const h1 = document.createElement('h1');
  h1.textContent = tool.name;

  const sub = document.createElement('p');
  sub.textContent = tool.whatItIs;
  sub.style.marginTop = '8px';

  left.append(h1, sub);
  heroGrid.appendChild(left);

  if (tool.image) {
    const right = document.createElement('div');
    const img = document.createElement('img');
    img.src = tool.image;
    img.alt = `${tool.name} measurement principle diagram`;
    img.className = 'detail-image';
    img.loading = 'lazy';
    right.appendChild(img);
    heroGrid.appendChild(right);
  }

  headerContainer.append(breadcrumb, heroGrid);
  header.appendChild(headerContainer);
  frag.appendChild(header);

  /* ── MAIN CONTENT ────────────────────────────────────────────────────── */
  const mainSec = document.createElement('section');
  mainSec.className = 'section';
  const mainContainer = document.createElement('div');
  mainContainer.className = 'container';

  // Working principle
  const prinBlock = document.createElement('div');
  prinBlock.className = 'detail-block';
  const prinH2 = document.createElement('h2');
  prinH2.textContent = 'Working principle';
  const prinP = document.createElement('p');
  prinP.textContent = tool.principle;
  prinBlock.append(prinH2, prinP);
  mainContainer.appendChild(prinBlock);

  // Specifications
  if (tool.specs && tool.specs.length) {
    const specBlock = document.createElement('div');
    specBlock.className = 'detail-block';
    const specH2 = document.createElement('h2');
    specH2.textContent = 'Technical specifications';
    const ul = document.createElement('ul');
    ul.className = 'detail-list';
    tool.specs.forEach(s => {
      const li = document.createElement('li');
      li.textContent = s;
      ul.appendChild(li);
    });
    specBlock.append(specH2, ul);
    mainContainer.appendChild(specBlock);
  }

  // Applications
  if (tool.applications && tool.applications.length) {
    const appBlock = document.createElement('div');
    appBlock.className = 'detail-block';
    const appH2 = document.createElement('h2');
    appH2.textContent = 'Fabrication applications';
    const ul = document.createElement('ul');
    ul.className = 'detail-list';
    tool.applications.forEach(a => {
      const li = document.createElement('li');
      li.textContent = a;
      ul.appendChild(li);
    });
    appBlock.append(appH2, ul);
    mainContainer.appendChild(appBlock);
  }

  // Advantages and limitations
  const tradeBlock = document.createElement('div');
  tradeBlock.className = 'detail-block';
  const tradeH2 = document.createElement('h2');
  tradeH2.textContent = 'Capabilities and limitations';
  tradeBlock.appendChild(tradeH2);

  if (tool.advantages && tool.advantages.length) {
    const advH3 = document.createElement('h3');
    advH3.textContent = 'Advantages';
    const advUl = document.createElement('ul');
    advUl.className = 'detail-list';
    tool.advantages.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      advUl.appendChild(li);
    });
    tradeBlock.append(advH3, advUl);
  }

  if (tool.limitations && tool.limitations.length) {
    const limH3 = document.createElement('h3');
    limH3.textContent = 'Limitations';
    const limUl = document.createElement('ul');
    limUl.className = 'detail-list';
    tool.limitations.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      limUl.appendChild(li);
    });
    tradeBlock.append(limH3, limUl);
  }

  mainContainer.appendChild(tradeBlock);

  // Manufacturers
  if (tool.manufacturers && tool.manufacturers.length) {
    const mfgBlock = document.createElement('div');
    mfgBlock.className = 'detail-block';
    const mfgH2 = document.createElement('h2');
    mfgH2.textContent = 'Equipment manufacturers';
    const tags = document.createElement('div');
    tags.className = 'company-tags';
    tool.manufacturers.forEach(m => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = m;
      tags.appendChild(chip);
    });
    mfgBlock.append(mfgH2, tags);
    mainContainer.appendChild(mfgBlock);
  }

  // Prev / Next navigation
  const navBar = document.createElement('div');
  navBar.className = 'step-nav-bar';

  if (prevTool) {
    const prevLink = document.createElement('a');
    prevLink.className = 'btn btn-secondary';
    prevLink.href = '#/tool/' + prevTool.slug;
    prevLink.textContent = `Previous: ${prevTool.name}`;
    navBar.appendChild(prevLink);
  } else {
    navBar.appendChild(document.createElement('span'));
  }

  if (nextTool) {
    const nextLink = document.createElement('a');
    nextLink.className = 'btn btn-primary';
    nextLink.href = '#/tool/' + nextTool.slug;
    nextLink.textContent = `Next: ${nextTool.name}`;
    navBar.appendChild(nextLink);
  }

  mainContainer.appendChild(navBar);
  mainSec.appendChild(mainContainer);
  frag.appendChild(mainSec);
  frag.appendChild(window._buildFooter());
  container.appendChild(frag);
};
