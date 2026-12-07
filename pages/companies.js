/* ─── pages/companies.js — Companies Directory Page ─────────────────────
   Security: All text inserted via textContent only.
   ────────────────────────────────────────────────────────────────────────── */

window.renderCompanies = function(container) {
  const data = window.SEMI_DATA;
  const frag = document.createDocumentFragment();

  /* ── PAGE HEADER ─────────────────────────────────────────────────────── */
  const header = document.createElement('section');
  header.className = 'page-header';
  const headerContainer = document.createElement('div');
  headerContainer.className = 'container';

  const h1 = document.createElement('h1');
  h1.textContent = 'Semiconductor foundries and equipment suppliers';

  const sub = document.createElement('p');
  sub.textContent = 'Overview of major chip manufacturers, integrated device manufacturers, and capital equipment vendors across the semiconductor supply chain.';

  const statsRow = document.createElement('div');
  statsRow.className = 'stats-grid';

  [
    { v: '$500B+', l: 'Global semiconductor market' },
    { v: '$120B+', l: 'Annual equipment market' },
    { v: '55%', l: 'Pure-play foundry share (TSMC)' },
    { v: '40M', l: 'Wafers per month global capacity' }
  ].forEach(s => {
    const card = document.createElement('div');
    card.className = 'stat-card';
    const val = document.createElement('div');
    val.className = 'stat-val';
    val.textContent = s.v;
    const lbl = document.createElement('div');
    lbl.className = 'stat-label';
    lbl.textContent = s.l;
    card.append(val, lbl);
    statsRow.appendChild(card);
  });

  headerContainer.append(h1, sub, statsRow);
  header.appendChild(headerContainer);
  frag.appendChild(header);

  /* ── FOUNDRIES & IDMs ────────────────────────────────────────────────── */
  const foundrySec = document.createElement('section');
  foundrySec.className = 'section';
  const foundryContainer = document.createElement('div');
  foundryContainer.className = 'container';

  const fTitle = document.createElement('h2');
  fTitle.className = 'section-title';
  fTitle.textContent = 'Foundries and integrated device manufacturers';

  const fDesc = document.createElement('p');
  fDesc.className = 'section-desc';
  fDesc.style.marginBottom = '24px';
  fDesc.textContent = 'Foundries fabricate integrated circuits for fabless design firms, while integrated device manufacturers design and manufacture chips in-house.';

  const foundryGrid = document.createElement('div');
  foundryGrid.className = 'companies-grid';

  (data.companies?.foundries || []).forEach(co => {
    foundryGrid.appendChild(buildCompanyCard(co));
  });

  foundryContainer.append(fTitle, fDesc, foundryGrid);
  foundrySec.appendChild(foundryContainer);
  frag.appendChild(foundrySec);

  /* ── EQUIPMENT SUPPLIERS ─────────────────────────────────────────────── */
  const eqSec = document.createElement('section');
  eqSec.className = 'section-gray';
  const eqContainer = document.createElement('div');
  eqContainer.className = 'container';

  const eTitle = document.createElement('h2');
  eTitle.className = 'section-title';
  eTitle.textContent = 'Equipment and metrology suppliers';

  const eDesc = document.createElement('p');
  eDesc.className = 'section-desc';
  eDesc.style.marginBottom = '24px';
  eDesc.textContent = 'Capital equipment companies provide lithography scanners, plasma etch chambers, thin-film deposition tools, and wafer inspection systems.';

  const eqGrid = document.createElement('div');
  eqGrid.className = 'companies-grid';

  (data.companies?.equipment || []).forEach(co => {
    eqGrid.appendChild(buildCompanyCard(co));
  });

  eqContainer.append(eTitle, eDesc, eqGrid);
  eqSec.appendChild(eqContainer);
  frag.appendChild(eqSec);

  frag.appendChild(window._buildFooter());
  container.appendChild(frag);
};

function buildCompanyCard(co) {
  const card = document.createElement('div');
  card.className = 'company-card';

  const header = document.createElement('div');
  header.className = 'company-card-header';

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
  meta.textContent = co.marketCap ? `${co.country} · ${co.marketCap}` : co.country;

  info.append(name, meta);
  header.append(logoBox, info);

  const desc = document.createElement('p');
  desc.className = 'company-card-desc';
  desc.textContent = co.description;

  const tags = document.createElement('div');
  tags.className = 'company-tags';
  (co.keyProducts || []).slice(0, 3).forEach(prod => {
    const chip = document.createElement('span');
    chip.className = 'chip';
    chip.textContent = prod;
    tags.appendChild(chip);
  });

  card.append(header, desc, tags);
  return card;
}
