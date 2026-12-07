/* ─── pages/careers.js — Careers Directory & Job Detail Application ────────
   Security:
   - All dynamic text via textContent only
   - Client-side file type & size validation on resume upload
   - TODO(security): Submit application payload to authenticated HTTPS endpoint
   ────────────────────────────────────────────────────────────────────────── */

(function() {
  'use strict';

  /* ── CAREERS LIST PAGE ───────────────────────────────────────────────── */
  window.renderCareers = function(container) {
    const jobs = window.SEMI_DATA?.careers || [];
    const frag = document.createDocumentFragment();

    // Header
    const header = document.createElement('section');
    header.className = 'page-header';
    const headerContainer = document.createElement('div');
    headerContainer.className = 'container';

    const h1 = document.createElement('h1');
    h1.textContent = 'Careers';

    const intro = document.createElement('p');
    intro.textContent = 'Join our engineering and research teams working on wafer fabrication, metrology systems, and IC reliability. Filter open positions below by keyword, location, department, or job type.';

    headerContainer.append(h1, intro);
    header.appendChild(headerContainer);
    frag.appendChild(header);

    // Main list + filters
    const mainSec = document.createElement('section');
    mainSec.className = 'section';
    const mainContainer = document.createElement('div');
    mainContainer.className = 'container';

    const h2 = document.createElement('h2');
    h2.textContent = 'Open positions';
    h2.style.marginBottom = '16px';

    // Filter controls
    const filters = document.createElement('div');
    filters.className = 'careers-filters';

    const searchInput = document.createElement('input');
    searchInput.type = 'search';
    searchInput.className = 'form-input';
    searchInput.placeholder = 'Search job title or keyword';
    searchInput.setAttribute('aria-label', 'Search jobs');

    const locations = ['All locations', ...new Set(jobs.map(j => j.location))];
    const locSelect = createSelect('Filter by location', locations);

    const departments = ['All departments', ...new Set(jobs.map(j => j.department))];
    const deptSelect = createSelect('Filter by department', departments);

    const types = ['All job types', ...new Set(jobs.map(j => j.type))];
    const typeSelect = createSelect('Filter by job type', types);

    filters.append(searchInput, locSelect, deptSelect, typeSelect);

    const countEl = document.createElement('p');
    countEl.style.cssText = 'font-size:0.875rem; color:var(--text-muted); margin-bottom:12px;';

    const listEl = document.createElement('div');
    listEl.className = 'job-list';
    listEl.setAttribute('role', 'list');

    function renderList() {
      listEl.replaceChildren();
      const q = searchInput.value.trim().toLowerCase();
      const loc = locSelect.value;
      const dept = deptSelect.value;
      const type = typeSelect.value;

      const filtered = jobs.filter(j => {
        const matchQ = !q || j.title.toLowerCase().includes(q) || j.summary.toLowerCase().includes(q) || j.department.toLowerCase().includes(q);
        const matchLoc = loc === 'All locations' || j.location === loc;
        const matchDept = dept === 'All departments' || j.department === dept;
        const matchType = type === 'All job types' || j.type === type;
        return matchQ && matchLoc && matchDept && matchType;
      });

      countEl.textContent = `Showing ${filtered.length} of ${jobs.length} open positions`;

      if (filtered.length === 0) {
        const empty = document.createElement('div');
        empty.style.padding = '32px 24px';
        empty.textContent = 'No open positions match your selected filters.';
        listEl.appendChild(empty);
        return;
      }

      filtered.forEach(job => {
        const row = document.createElement('div');
        row.className = 'job-row';
        row.setAttribute('role', 'listitem');

        const left = document.createElement('div');
        const title = document.createElement('h3');
        title.className = 'job-row-title';
        title.textContent = job.title;

        const meta = document.createElement('div');
        meta.className = 'job-row-meta';
        meta.textContent = `${job.location} · ${job.department} · ${job.type}`;

        left.append(title, meta);

        const applyBtn = document.createElement('a');
        applyBtn.className = 'btn btn-primary btn-sm';
        applyBtn.href = '#/careers/' + job.slug;
        applyBtn.textContent = 'Apply';

        row.append(left, applyBtn);
        listEl.appendChild(row);
      });
    }

    searchInput.addEventListener('input', renderList);
    locSelect.addEventListener('change', renderList);
    deptSelect.addEventListener('change', renderList);
    typeSelect.addEventListener('change', renderList);

    renderList();

    mainContainer.append(h2, filters, countEl, listEl);
    mainSec.appendChild(mainContainer);
    frag.appendChild(mainSec);
    frag.appendChild(window._buildFooter());
    container.appendChild(frag);
  };

  function createSelect(ariaLabel, options) {
    const sel = document.createElement('select');
    sel.className = 'form-select';
    sel.setAttribute('aria-label', ariaLabel);
    options.forEach(opt => {
      const o = document.createElement('option');
      o.value = opt;
      o.textContent = opt;
      sel.appendChild(o);
    });
    return sel;
  }

  /* ── JOB DETAIL & APPLICATION PAGE ───────────────────────────────────── */
  window.renderJobDetail = function(container, slug) {
    const jobs = window.SEMI_DATA?.careers || [];
    const job = jobs.find(j => j.slug === slug);

    if (!job) {
      const errSec = document.createElement('section');
      errSec.className = 'section';
      const errInner = document.createElement('div');
      errInner.className = 'container';
      const h1 = document.createElement('h1');
      h1.textContent = 'Position not found';
      const p = document.createElement('p');
      p.textContent = 'The requested job listing could not be found.';
      p.style.margin = '12px 0 24px';
      const back = document.createElement('a');
      back.className = 'btn btn-primary';
      back.href = '#/careers';
      back.textContent = 'View all open positions';
      errInner.append(h1, p, back);
      errSec.appendChild(errInner);
      container.appendChild(errSec);
      container.appendChild(window._buildFooter());
      return;
    }

    const frag = document.createDocumentFragment();

    // Header
    const header = document.createElement('section');
    header.className = 'page-header';
    const headerContainer = document.createElement('div');
    headerContainer.className = 'container';

    const breadcrumb = document.createElement('nav');
    breadcrumb.className = 'breadcrumb';
    breadcrumb.setAttribute('aria-label', 'Breadcrumb');
    const homeA = document.createElement('a');
    homeA.href = '#/';
    homeA.textContent = 'Home';
    const s1 = document.createElement('span');
    s1.textContent = '/';
    const carA = document.createElement('a');
    carA.href = '#/careers';
    carA.textContent = 'Careers';
    const s2 = document.createElement('span');
    s2.textContent = '/';
    const cur = document.createElement('span');
    cur.textContent = job.title;
    breadcrumb.append(homeA, s1, carA, s2, cur);

    const h1 = document.createElement('h1');
    h1.textContent = job.title;

    const meta = document.createElement('p');
    meta.textContent = `${job.location} · ${job.department} · ${job.type} — ${job.summary}`;
    meta.style.marginTop = '8px';

    headerContainer.append(breadcrumb, h1, meta);
    header.appendChild(headerContainer);
    frag.appendChild(header);

    // Main layout: left description, right application form
    const mainSec = document.createElement('section');
    mainSec.className = 'section';
    const mainContainer = document.createElement('div');
    mainContainer.className = 'container';

    const layout = document.createElement('div');
    layout.className = 'job-detail-layout';

    const left = document.createElement('div');

    const respBlock = document.createElement('div');
    respBlock.className = 'detail-block';
    const respH2 = document.createElement('h2');
    respH2.textContent = 'Responsibilities';
    const respUl = document.createElement('ul');
    respUl.className = 'detail-list';
    job.responsibilities.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      respUl.appendChild(li);
    });
    respBlock.append(respH2, respUl);

    const reqBlock = document.createElement('div');
    reqBlock.className = 'detail-block';
    const reqH2 = document.createElement('h2');
    reqH2.textContent = 'Requirements';
    const reqUl = document.createElement('ul');
    reqUl.className = 'detail-list';
    job.requirements.forEach(item => {
      const li = document.createElement('li');
      li.textContent = item;
      reqUl.appendChild(li);
    });
    reqBlock.append(reqH2, reqUl);

    const jumpBtn = document.createElement('a');
    jumpBtn.className = 'btn btn-secondary';
    jumpBtn.href = '#apply-form';
    jumpBtn.textContent = 'Apply for this role';
    jumpBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const el = document.getElementById('apply-name');
      if (el) el.focus();
    });

    left.append(respBlock, reqBlock, jumpBtn);

    // Application form
    const applyCard = document.createElement('div');
    applyCard.className = 'apply-card';
    applyCard.id = 'apply-form';

    const formH2 = document.createElement('h2');
    formH2.textContent = 'Submit application';
    formH2.style.marginBottom = '16px';

    const statusBox = document.createElement('div');
    statusBox.setAttribute('aria-live', 'polite');

    const form = document.createElement('form');
    form.setAttribute('novalidate', '');

    const fName = makeFormField('apply-name', 'Full name', 'text', 'name', true);
    const fEmail = makeFormField('apply-email', 'Email address', 'email', 'email', true);
    const fPhone = makeFormField('apply-phone', 'Phone number', 'tel', 'tel', true);
    const fResume = makeFileField('apply-resume', 'Resume (PDF, DOC, or DOCX)');
    const fLinkedin = makeFormField('apply-linkedin', 'LinkedIn URL', 'url', 'url', false);

    const submitBtn = document.createElement('button');
    submitBtn.type = 'submit';
    submitBtn.className = 'btn btn-primary';
    submitBtn.style.width = '100%';
    submitBtn.textContent = 'Submit application';

    form.append(fName.group, fEmail.group, fPhone.group, fResume.group, fLinkedin.group, submitBtn);

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      statusBox.replaceChildren();
      let valid = true;

      if (!fName.input.value.trim()) {
        setFieldError(fName, 'Enter your full name.');
        valid = false;
      } else {
        setFieldError(fName, '');
      }

      const emailVal = fEmail.input.value.trim();
      if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        setFieldError(fEmail, 'Enter a valid email address.');
        valid = false;
      } else {
        setFieldError(fEmail, '');
      }

      if (!fPhone.input.value.trim()) {
        setFieldError(fPhone, 'Enter your phone number.');
        valid = false;
      } else {
        setFieldError(fPhone, '');
      }

      const file = fResume.input.files[0];
      if (!file) {
        setFieldError(fResume, 'Attach your resume file.');
        valid = false;
      } else if (file.size > 10 * 1024 * 1024) {
        setFieldError(fResume, 'Resume file must be 10 MB or smaller.');
        valid = false;
      } else {
        setFieldError(fResume, '');
      }

      const liVal = fLinkedin.input.value.trim();
      if (liVal && !/^https?:\/\/.+/i.test(liVal)) {
        setFieldError(fLinkedin, 'Enter a valid URL starting with https://');
        valid = false;
      } else {
        setFieldError(fLinkedin, '');
      }

      if (!valid) return;

      // TODO(security): Upload multipart application to authenticated HTTPS backend endpoint
      const success = document.createElement('div');
      success.className = 'alert-success';
      success.textContent = `Application received for ${job.title}. Our recruiting team will review your submission and follow up by email.`;
      statusBox.appendChild(success);
      form.reset();
    });

    applyCard.append(formH2, statusBox, form);
    layout.append(left, applyCard);
    mainContainer.appendChild(layout);
    mainSec.appendChild(mainContainer);
    frag.appendChild(mainSec);
    frag.appendChild(window._buildFooter());
    container.appendChild(frag);
  };

  function makeFormField(id, label, type, autocomplete, required) {
    const group = document.createElement('div');
    group.className = 'form-group';
    const lbl = document.createElement('label');
    lbl.className = 'form-label';
    lbl.setAttribute('for', id);
    lbl.textContent = label;
    const input = document.createElement('input');
    input.className = 'form-input';
    input.id = id;
    input.name = id;
    input.type = type;
    if (autocomplete) input.setAttribute('autocomplete', autocomplete);
    if (required) input.required = true;
    const err = document.createElement('div');
    err.className = 'form-error';
    err.setAttribute('aria-live', 'polite');
    group.append(lbl, input, err);
    return { group, input, err };
  }

  function makeFileField(id, label) {
    const group = document.createElement('div');
    group.className = 'form-group';
    const lbl = document.createElement('label');
    lbl.className = 'form-label';
    lbl.setAttribute('for', id);
    lbl.textContent = label;
    const input = document.createElement('input');
    input.className = 'form-input';
    input.id = id;
    input.name = id;
    input.type = 'file';
    input.accept = '.pdf,.doc,.docx';
    input.required = true;
    const err = document.createElement('div');
    err.className = 'form-error';
    err.setAttribute('aria-live', 'polite');
    group.append(lbl, input, err);
    return { group, input, err };
  }

  function setFieldError(field, msg) {
    field.err.textContent = msg;
    if (msg) {
      field.input.classList.add('invalid');
    } else {
      field.input.classList.remove('invalid');
    }
  }
})();
