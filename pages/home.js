/* ─── pages/home.js — Home Page Renderer ─────────────────────────────────
   Clean TI-inspired layout: Hero, 13-step process grid, inspection tools,
   companies grid, and Careers CTA.
   Security: All dynamic text set via textContent only.
   ────────────────────────────────────────────────────────────────────────── */

window.renderHome = function(container) {
  const data = window.SEMI_DATA;
  const frag = document.createDocumentFragment();

  /* ── HERO ────────────────────────────────────────────────────────────── */
  const hero = document.createElement('section');
  hero.className = 'hero-section';
  hero.setAttribute('aria-label', 'Platform overview');

  const heroContainer = document.createElement('div');
  heroContainer.className = 'container';

  const heroInner = document.createElement('div');
  heroInner.className = 'hero-inner';

  const h1 = document.createElement('h1');
  h1.className = 'hero-title';
  h1.textContent = 'Semiconductor manufacturing and inspection reference';

  const heroSub = document.createElement('p');
  heroSub.className = 'hero-sub';
  heroSub.textContent = 'Technical documentation covering the 13 phases of integrated circuit fabrication, cleanroom metrology instruments, and global semiconductor equipment suppliers.';

  const cta = document.createElement('div');
  cta.className = 'hero-cta';

  const btnProcess = document.createElement('a');
  btnProcess.className = 'btn btn-primary';
  btnProcess.href = '#/process-flow';
  btnProcess.textContent = 'Explore manufacturing process';

  const btnTools = document.createElement('a');
  btnTools.className = 'btn btn-secondary';
  btnTools.href = '#/tools';
  btnTools.textContent = 'View inspection tools';

  cta.append(btnProcess, btnTools);
  heroInner.append(h1, heroSub, cta);
  heroContainer.appendChild(heroInner);
  hero.appendChild(heroContainer);
  frag.appendChild(hero);

  /* ── 13-STEP MANUFACTURING PROCESS ───────────────────────────────────── */
  const processSection = document.createElement('section');
  processSection.id = 'process-flow';
  processSection.className = 'section';

  const procContainer = document.createElement('div');
  procContainer.className = 'container';

  const procHeader = document.createElement('div');
  procHeader.className = 'section-header';

  const procHeaderText = document.createElement('div');
  const procTitle = document.createElement('h2');
  procTitle.className = 'section-title';
  procTitle.textContent = 'Manufacturing process';

  const procDesc = document.createElement('p');
  procDesc.className = 'section-desc';
  procDesc.textContent = 'Modern integrated circuit fabrication spans 13 core process modules, from raw silicon crystal growth to final package reliability qualification.';

  procHeaderText.append(procTitle, procDesc);
  procHeader.appendChild(procHeaderText);

  const processGrid = document.createElement('div');
  processGrid.className = 'process-grid';
  processGrid.setAttribute('role', 'list');

  (data.steps || []).forEach(step => {
    const card = document.createElement('a');
    card.className = 'process-card';
    card.href = '#/process/' + step.slug;
    card.setAttribute('role', 'listitem');

    const num = document.createElement('span');
    num.className = 'process-card-num';
    num.textContent = 'Step ' + step.stepNumber;

    const title = document.createElement('h3');
    title.className = 'process-card-title';
    title.textContent = step.title;

    const desc = document.createElement('p');
    desc.className = 'process-card-desc';
    desc.textContent = step.shortDesc;

    const linkText = document.createElement('span');
    linkText.className = 'process-card-link';
    linkText.textContent = 'Read specification';

    card.append(num, title, desc, linkText);
    processGrid.appendChild(card);
  });

  procContainer.append(procHeader, processGrid);
  processSection.appendChild(procContainer);
  frag.appendChild(processSection);

  /* ── INSPECTION EQUIPMENT ────────────────────────────────────────────── */
  const toolsSection = document.createElement('section');
  toolsSection.className = 'section-gray';

  const toolsContainer = document.createElement('div');
  toolsContainer.className = 'container';

  const toolsHeader = document.createElement('div');
  toolsHeader.className = 'section-header';

  const toolsHeaderText = document.createElement('div');
  const toolsTitle = document.createElement('h2');
  toolsTitle.className = 'section-title';
  toolsTitle.textContent = 'Inspection and metrology equipment';

  const toolsDesc = document.createElement('p');
  toolsDesc.className = 'section-desc';
  toolsDesc.textContent = 'Optical, electron-beam, scanning probe, and X-ray instruments used to measure critical dimensions and detect wafer defects.';

  toolsHeaderText.append(toolsTitle, toolsDesc);

  const toolsAllLink = document.createElement('a');
  toolsAllLink.className = 'btn btn-secondary';
  toolsAllLink.href = '#/tools';
  toolsAllLink.textContent = 'All inspection tools';

  toolsHeader.append(toolsHeaderText, toolsAllLink);

  const toolsGrid = document.createElement('div');
  toolsGrid.className = 'tools-grid';

  (data.tools || []).forEach(tool => {
    const card = document.createElement('a');
    card.className = 'tool-card';
    card.href = '#/tool/' + tool.slug;

    if (tool.image) {
      const imgWrap = document.createElement('div');
      imgWrap.className = 'tool-card-img-wrap';
      const img = document.createElement('img');
      img.className = 'tool-card-img';
      img.src = tool.image;
      img.alt = `${tool.name} measurement diagram`;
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
    toolsGrid.appendChild(card);
  });

  toolsContainer.append(toolsHeader, toolsGrid);
  toolsSection.appendChild(toolsContainer);
  frag.appendChild(toolsSection);

  /* ── COMPANIES GRID ──────────────────────────────────────────────────── */
  const coSection = document.createElement('section');
  coSection.className = 'section';

  const coContainer = document.createElement('div');
  coContainer.className = 'container';

  const coHeader = document.createElement('div');
  coHeader.className = 'section-header';

  const coHeaderText = document.createElement('div');
  const coTitle = document.createElement('h2');
  coTitle.className = 'section-title';
  coTitle.textContent = 'Industry foundries and equipment suppliers';

  const coDesc = document.createElement('p');
  coDesc.className = 'section-desc';
  coDesc.textContent = 'Leading wafer foundries, integrated device manufacturers, and capital equipment vendors across the global supply chain.';

  coHeaderText.append(coTitle, coDesc);

  const coAllLink = document.createElement('a');
  coAllLink.className = 'btn btn-secondary';
  coAllLink.href = '#/companies';
  coAllLink.textContent = 'View full directory';

  coHeader.append(coHeaderText, coAllLink);

  const coGrid = document.createElement('div');
  coGrid.className = 'companies-grid';

  const previewCompanies = [
    ...(data.companies?.foundries || []).slice(0, 3),
    ...(data.companies?.equipment || []).slice(0, 3)
  ];

  previewCompanies.forEach(co => {
    const card = document.createElement('div');
    card.className = 'company-card';

    const header = document.createElement('div');
    header.className = 'company-card-header';

    const logoBox = document.createElement('div');
    logoBox.className = 'company-logo-box';
    logoBox.setAttribute('aria-hidden', 'true');
    logoBox.textContent = co.name.slice(0, 2).toUpperCase();

    const info = document.createElement('div');
    const coName = document.createElement('h3');
    coName.className = 'company-card-name';
    coName.textContent = co.name;

    const coMeta = document.createElement('div');
    coMeta.className = 'company-card-meta';
    coMeta.textContent = co.country;

    info.append(coName, coMeta);
    header.append(logoBox, info);

    const desc = document.createElement('p');
    desc.className = 'company-card-desc';
    desc.textContent = co.specialization;

    card.append(header, desc);
    coGrid.appendChild(card);
  });

  coContainer.append(coHeader, coGrid);
  coSection.appendChild(coContainer);
  frag.appendChild(coSection);

  /* ── CAREERS CALL TO ACTION ──────────────────────────────────────────── */
  const careersSection = document.createElement('section');
  careersSection.className = 'section-gray';

  const careersContainer = document.createElement('div');
  careersContainer.className = 'container';

  const ctaBox = document.createElement('div');
  ctaBox.className = 'careers-cta-box';

  const ctaText = document.createElement('div');
  const ctaTitle = document.createElement('h2');
  ctaTitle.className = 'section-title';
  ctaTitle.textContent = 'Careers at ELCHIP';

  const ctaDesc = document.createElement('p');
  ctaDesc.className = 'section-desc';
  ctaDesc.textContent = 'Explore open engineering roles in wafer fabrication, metrology systems, plasma etch, and IC reliability testing.';

  ctaText.append(ctaTitle, ctaDesc);

  const ctaBtn = document.createElement('a');
  ctaBtn.className = 'btn btn-primary';
  ctaBtn.href = '#/careers';
  ctaBtn.textContent = 'View open positions';

  ctaBox.append(ctaText, ctaBtn);
  careersContainer.appendChild(ctaBox);
  careersSection.appendChild(careersContainer);
  frag.appendChild(careersSection);

  /* ── FOOTER ──────────────────────────────────────────────────────────── */
  frag.appendChild(window._buildFooter());
  container.appendChild(frag);
};
