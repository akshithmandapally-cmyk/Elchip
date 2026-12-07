/* ─── pages/process.js — Manufacturing Step Detail Page ───────────────────
   Security: All dynamic content inserted via textContent only.
   ────────────────────────────────────────────────────────────────────────── */

window.renderProcess = function(container, slug) {
  const data = window.SEMI_DATA;
  const step = (data.steps || []).find(s => s.slug === slug);

  if (!step) {
    const errSec = document.createElement('section');
    errSec.className = 'section';
    const errInner = document.createElement('div');
    errInner.className = 'container';
    const h1 = document.createElement('h1');
    h1.textContent = 'Process step not found';
    const p = document.createElement('p');
    p.textContent = 'The requested manufacturing step could not be found.';
    p.style.margin = '12px 0 24px';
    const back = document.createElement('a');
    back.className = 'btn btn-primary';
    back.href = '#/process-flow';
    back.textContent = 'Return to manufacturing process';
    errInner.append(h1, p, back);
    errSec.appendChild(errInner);
    container.appendChild(errSec);
    container.appendChild(window._buildFooter());
    return;
  }

  const stepIndex = data.steps.findIndex(s => s.slug === slug);
  const prevStep = stepIndex > 0 ? data.steps[stepIndex - 1] : null;
  const nextStep = stepIndex < data.steps.length - 1 ? data.steps[stepIndex + 1] : null;

  const frag = document.createDocumentFragment();

  /* ── PAGE HEADER ─────────────────────────────────────────────────────── */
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
  const sep1 = document.createElement('span');
  sep1.textContent = '/';
  const flowLink = document.createElement('a');
  flowLink.href = '#/process-flow';
  flowLink.textContent = 'Manufacturing Process';
  const sep2 = document.createElement('span');
  sep2.textContent = '/';
  const cur = document.createElement('span');
  cur.textContent = `Step ${step.stepNumber}`;
  breadcrumb.append(homeLink, sep1, flowLink, sep2, cur);

  const heroGrid = document.createElement('div');
  heroGrid.className = step.image ? 'detail-hero-grid' : '';

  const left = document.createElement('div');
  const h1 = document.createElement('h1');
  h1.textContent = step.title;

  const shortDesc = document.createElement('p');
  shortDesc.textContent = step.shortDesc;
  shortDesc.style.marginTop = '8px';

  left.append(h1, shortDesc);
  heroGrid.appendChild(left);

  if (step.image) {
    const right = document.createElement('div');
    const img = document.createElement('img');
    img.src = step.image;
    img.alt = `${step.title} semiconductor cleanroom equipment`;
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

  // Overview
  const ovBlock = document.createElement('div');
  ovBlock.className = 'detail-block';
  const ovH2 = document.createElement('h2');
  ovH2.textContent = 'Process overview';
  const ovP = document.createElement('p');
  ovP.textContent = step.overview;
  ovBlock.append(ovH2, ovP);
  mainContainer.appendChild(ovBlock);

  // Technical details
  if (step.technicalDetail) {
    const techBlock = document.createElement('div');
    techBlock.className = 'detail-block';
    const techH2 = document.createElement('h2');
    techH2.textContent = 'Technical parameters';
    techBlock.appendChild(techH2);

    step.technicalDetail.split('\n\n').forEach(paragraph => {
      const p = document.createElement('p');
      p.textContent = paragraph;
      p.style.marginBottom = '12px';
      techBlock.appendChild(p);
    });
    mainContainer.appendChild(techBlock);
  }

  // Process sequence
  if (step.processFlow && step.processFlow.length) {
    const flowBlock = document.createElement('div');
    flowBlock.className = 'detail-block';
    const flowH2 = document.createElement('h2');
    flowH2.textContent = 'Process sequence';
    flowBlock.appendChild(flowH2);

    const flowGrid = document.createElement('div');
    flowGrid.className = 'flow-steps-grid';

    step.processFlow.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'flow-step-item';

      const title = document.createElement('h3');
      title.className = 'flow-step-title';
      title.textContent = `${idx + 1}. ${item.step}`;

      const desc = document.createElement('p');
      desc.textContent = item.desc || '';
      desc.style.fontSize = '0.9375rem';

      card.append(title, desc);
      flowGrid.appendChild(card);
    });

    flowBlock.appendChild(flowGrid);
    mainContainer.appendChild(flowBlock);
  }

  // Related inspection tools
  const relatedTools = (data.tools || []).filter(t => (step.inspectionTools || []).includes(t.slug));
  if (relatedTools.length) {
    const toolsBlock = document.createElement('div');
    toolsBlock.className = 'detail-block';
    const toolsH2 = document.createElement('h2');
    toolsH2.textContent = 'Inspection and metrology equipment';
    toolsBlock.appendChild(toolsH2);

    const toolsGrid = document.createElement('div');
    toolsGrid.className = 'tools-grid';

    relatedTools.forEach(tool => {
      const card = document.createElement('a');
      card.className = 'tool-card';
      card.href = '#/tool/' + tool.slug;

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

    toolsBlock.appendChild(toolsGrid);
    mainContainer.appendChild(toolsBlock);
  }

  // Suppliers
  if (step.companyDetails && step.companyDetails.length) {
    const coBlock = document.createElement('div');
    coBlock.className = 'detail-block';
    const coH2 = document.createElement('h2');
    coH2.textContent = 'Equipment and material suppliers';
    coBlock.appendChild(coH2);

    const coGrid = document.createElement('div');
    coGrid.className = 'companies-grid';

    step.companyDetails.forEach(co => {
      const card = document.createElement('div');
      card.className = 'company-card';

      const hdr = document.createElement('div');
      hdr.className = 'company-card-header';

      const logoBox = document.createElement('div');
      logoBox.className = 'company-logo-box';
      logoBox.setAttribute('aria-hidden', 'true');
      logoBox.textContent = co.name.slice(0, 2).toUpperCase();

      const info = document.createElement('div');
      const name = document.createElement('h3');
      name.className = 'company-card-name';
      name.textContent = co.name;
      const meta = document.createElement('div');
      meta.className = 'company-card-meta';
      meta.textContent = co.country;
      info.append(name, meta);
      hdr.append(logoBox, info);

      const role = document.createElement('p');
      role.className = 'company-card-desc';
      role.textContent = co.role;

      card.append(hdr, role);
      coGrid.appendChild(card);
    });

    coBlock.appendChild(coGrid);
    mainContainer.appendChild(coBlock);
  }

  // Step navigation
  const navBar = document.createElement('div');
  navBar.className = 'step-nav-bar';

  if (prevStep) {
    const prevLink = document.createElement('a');
    prevLink.className = 'btn btn-secondary';
    prevLink.href = '#/process/' + prevStep.slug;
    prevLink.textContent = `Previous: Step ${prevStep.stepNumber} — ${prevStep.title}`;
    navBar.appendChild(prevLink);
  } else {
    navBar.appendChild(document.createElement('span'));
  }

  if (nextStep) {
    const nextLink = document.createElement('a');
    nextLink.className = 'btn btn-primary';
    nextLink.href = '#/process/' + nextStep.slug;
    nextLink.textContent = `Next: Step ${nextStep.stepNumber} — ${nextStep.title}`;
    navBar.appendChild(nextLink);
  }

  mainContainer.appendChild(navBar);
  mainSec.appendChild(mainContainer);
  frag.appendChild(mainSec);

  frag.appendChild(window._buildFooter());
  container.appendChild(frag);
};
