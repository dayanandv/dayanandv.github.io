/* ==========================================================================
   Dr. Dayanand V. — Academic Faculty Website Controller
   Handles: Theme toggle, ARIA tabs with URL hash sync, publication filtering,
            BibTeX generation & modal, and clipboard utilities.
   ========================================================================== */

(function () {
  'use strict';

  const VALID_TABS = ['overview', 'publications', 'research'];
  const THEME_LABELS = {
    diffusion: 'Information Diffusion & Graph Dynamics',
    security: 'Adversarial & Security Analytics',
    'applied-ai': 'Applied AI: Health & Ecology'
  };

  const state = {
    publications: [],
    activeTab: 'overview',
    filterType: 'All',
    filterYear: 'All',
    filterTheme: 'All',
    searchQuery: '',
    activeBibtexPub: null,
    lastFocusedElement: null
  };

  // DOM References
  const tabButtons = Array.from(document.querySelectorAll('[role="tab"]'));
  const tabPanels = Array.from(document.querySelectorAll('[role="tabpanel"]'));
  const pubTabCount = document.getElementById('pub-tab-count');
  const pubListEl = document.getElementById('pub-list');
  const pubStatusEl = document.getElementById('pub-status');
  const pubResetBtn = document.getElementById('pub-reset-btn');
  const pubTypeButtons = Array.from(document.querySelectorAll('#pub-type-filters .filter-pill'));
  const pubYearSelect = document.getElementById('pub-year-select');
  const pubSearchInput = document.getElementById('pub-search');

  const modalBackdrop = document.getElementById('bibtex-modal');
  const modalTitle = document.getElementById('bibtex-modal-title');
  const modalCode = document.getElementById('bibtex-content');
  const modalTodoHint = document.getElementById('bibtex-todo-hint');
  const modalCloseBtn = document.getElementById('bibtex-close-btn');
  const modalCopyBtn = document.getElementById('bibtex-copy-btn');
  const modalDownloadBtn = document.getElementById('bibtex-download-btn');
  const modalCopyStatus = document.getElementById('bibtex-copy-status');

  const themeToggleBtn = document.getElementById('theme-toggle');
  const printCvBtn = document.getElementById('print-cv-btn');
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailStatus = document.getElementById('copy-email-status');

  /* ------------------------------------------------------------------------
     Theme Toggle
     ------------------------------------------------------------------------ */
  function getEffectiveTheme() {
    const explicit = document.documentElement.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('faculty-site-theme', theme);
    } catch (e) {}
    updateThemeButtonLabel();
  }

  function updateThemeButtonLabel() {
    if (!themeToggleBtn) return;
    const isDark = getEffectiveTheme() === 'dark';
    const labelSpan = themeToggleBtn.querySelector('.theme-label');
    if (labelSpan) {
      labelSpan.textContent = isDark ? 'Light' : 'Dark';
    }
    themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  }

  if (themeToggleBtn) {
    updateThemeButtonLabel();
    themeToggleBtn.addEventListener('click', function () {
      const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  /* ------------------------------------------------------------------------
     Print CV & Email Copy
     ------------------------------------------------------------------------ */
  if (printCvBtn) {
    printCvBtn.addEventListener('click', function () {
      window.print();
    });
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async function () {
      const email = copyEmailBtn.getAttribute('data-copy');
      if (!email) return;
      try {
        await copyText(email);
        const orig = copyEmailBtn.textContent;
        copyEmailBtn.textContent = 'Copied';
        if (copyEmailStatus) copyEmailStatus.textContent = 'Email copied to clipboard.';
        window.setTimeout(function () {
          copyEmailBtn.textContent = orig;
          if (copyEmailStatus) copyEmailStatus.textContent = '';
        }, 1800);
      } catch (e) {
        if (copyEmailStatus) copyEmailStatus.textContent = 'Copy failed. Please copy manually.';
      }
    });
  }

  /* ------------------------------------------------------------------------
     Accessible ARIA Tabs + URL Hash Sync
     ------------------------------------------------------------------------ */
  function activateTab(tabName, options) {
    const opts = options || {};
    const target = VALID_TABS.includes(tabName) ? tabName : 'overview';
    state.activeTab = target;

    tabButtons.forEach(function (btn) {
      const isSelected = btn.getAttribute('data-tab') === target;
      btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      btn.setAttribute('tabindex', isSelected ? '0' : '-1');
      if (isSelected && opts.focusTab) {
        btn.focus();
      }
    });

    tabPanels.forEach(function (panel) {
      const isTarget = panel.id === 'panel-' + target;
      panel.hidden = !isTarget;
    });

    if (opts.updateHash !== false) {
      const newHash = '#' + target;
      if (window.location.hash !== newHash) {
        if (opts.pushHistory) {
          history.pushState(null, '', newHash);
        } else {
          history.replaceState(null, '', newHash);
        }
      }
    }
  }

  function getTabFromHash() {
    const raw = (window.location.hash || '').replace(/^#/, '').toLowerCase();
    return VALID_TABS.includes(raw) ? raw : 'overview';
  }

  tabButtons.forEach(function (btn, index) {
    btn.addEventListener('click', function () {
      activateTab(btn.getAttribute('data-tab'), { pushHistory: true });
    });

    btn.addEventListener('keydown', function (event) {
      let nextIndex = null;
      if (event.key === 'ArrowRight') {
        nextIndex = (index + 1) % tabButtons.length;
      } else if (event.key === 'ArrowLeft') {
        nextIndex = (index - 1 + tabButtons.length) % tabButtons.length;
      } else if (event.key === 'Home') {
        nextIndex = 0;
      } else if (event.key === 'End') {
        nextIndex = tabButtons.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        const nextBtn = tabButtons[nextIndex];
        activateTab(nextBtn.getAttribute('data-tab'), { focusTab: true, pushHistory: true });
      }
    });
  });

  window.addEventListener('hashchange', function () {
    activateTab(getTabFromHash(), { updateHash: false });
  });

  // Inline cross-tab links (e.g., Overview -> Research)
  document.querySelectorAll('[data-goto-tab]').forEach(function (el) {
    el.addEventListener('click', function (event) {
      event.preventDefault();
      const targetTab = el.getAttribute('data-goto-tab');
      activateTab(targetTab, { pushHistory: true });
      const tabsBar = document.querySelector('.tabs-bar');
      if (tabsBar) tabsBar.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Research cards -> jump to Publications filtered by theme
  document.querySelectorAll('[data-filter-theme]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const theme = btn.getAttribute('data-filter-theme');
      state.filterType = 'All';
      state.filterYear = 'All';
      state.searchQuery = '';
      state.filterTheme = theme || 'All';
      syncFilterControlsUI();
      renderPublications();
      activateTab('publications', { pushHistory: true });
      const tabsBar = document.querySelector('.tabs-bar');
      if (tabsBar) tabsBar.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  /* ------------------------------------------------------------------------
     Publications: Load, Filter, Render
     ------------------------------------------------------------------------ */
  function syncFilterControlsUI() {
    pubTypeButtons.forEach(function (btn) {
      const isActive = btn.getAttribute('data-type') === state.filterType;
      btn.classList.toggle('is-active', isActive);
      btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
    if (pubYearSelect) pubYearSelect.value = state.filterYear;
    if (pubSearchInput) pubSearchInput.value = state.searchQuery;
  }

  function populateYearFilter(publications) {
    if (!pubYearSelect) return;
    const years = Array.from(new Set(publications.map(function (p) { return p.year; })))
      .sort(function (a, b) { return b - a; });

    pubYearSelect.innerHTML = '<option value="All">All Years</option>';
    years.forEach(function (year) {
      const opt = document.createElement('option');
      opt.value = String(year);
      opt.textContent = String(year);
      pubYearSelect.appendChild(opt);
    });
  }

  function updateTypeCounts(publications) {
    const counts = { All: publications.length, Journal: 0, Conference: 0, Dataset: 0 };
    publications.forEach(function (p) {
      if (Object.prototype.hasOwnProperty.call(counts, p.type)) {
        counts[p.type] += 1;
      }
    });

    if (pubTabCount) pubTabCount.textContent = String(publications.length);

    pubTypeButtons.forEach(function (btn) {
      const type = btn.getAttribute('data-type');
      const count = counts[type] || 0;
      btn.textContent = type + ' (' + count + ')';
    });
  }

  function getFilteredPublications() {
    const query = state.searchQuery.trim().toLowerCase();
    return state.publications.filter(function (pub) {
      if (state.filterType !== 'All' && pub.type !== state.filterType) return false;
      if (state.filterYear !== 'All' && String(pub.year) !== state.filterYear) return false;
      if (state.filterTheme !== 'All' && pub.theme !== state.filterTheme) return false;
      if (query) {
        const haystack = [pub.title, pub.venue, pub.authors, pub.type, String(pub.year)]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function typeBadgeClass(type) {
    if (type === 'Journal') return 'pub-type-journal';
    if (type === 'Conference') return 'pub-type-conference';
    return 'pub-type-dataset';
  }

  function renderPublications() {
    if (!pubListEl) return;
    const filtered = getFilteredPublications();
    const total = state.publications.length;
    const isFiltered =
      state.filterType !== 'All' ||
      state.filterYear !== 'All' ||
      state.filterTheme !== 'All' ||
      state.searchQuery.trim() !== '';

    if (pubStatusEl) {
      let statusText = 'Showing ' + filtered.length + ' of ' + total + ' entries';
      if (state.filterTheme !== 'All' && THEME_LABELS[state.filterTheme]) {
        statusText += ' · Theme: ' + THEME_LABELS[state.filterTheme];
      }
      pubStatusEl.textContent = statusText;
    }

    if (pubResetBtn) {
      pubResetBtn.hidden = !isFiltered;
    }

    pubListEl.innerHTML = '';

    if (filtered.length === 0) {
      const emptyLi = document.createElement('li');
      emptyLi.className = 'pub-empty';
      emptyLi.innerHTML =
        '<p>No publications match the current filter.</p>' +
        '<p>Try clearing the search query or resetting filters.</p>';
      pubListEl.appendChild(emptyLi);
      return;
    }

    filtered.forEach(function (pub) {
      const li = document.createElement('li');
      li.className = 'pub-card';

      const body = document.createElement('div');
      body.className = 'pub-body';

      const metaTop = document.createElement('div');
      metaTop.className = 'pub-meta-top';

      const yearSpan = document.createElement('span');
      yearSpan.className = 'pub-year';
      yearSpan.textContent = String(pub.year);
      metaTop.appendChild(yearSpan);

      const typeSpan = document.createElement('span');
      typeSpan.className = 'pub-type-badge ' + typeBadgeClass(pub.type);
      typeSpan.textContent = pub.type;
      metaTop.appendChild(typeSpan);

      body.appendChild(metaTop);

      const titleEl = document.createElement('h3');
      titleEl.className = 'pub-title';
      titleEl.textContent = pub.title;
      body.appendChild(titleEl);

      if (pub.authors && pub.authors.trim()) {
        const authorsEl = document.createElement('p');
        authorsEl.className = 'pub-authors';
        authorsEl.textContent = pub.authors;
        body.appendChild(authorsEl);
      }

      const venueEl = document.createElement('p');
      venueEl.className = 'pub-venue';
      const venueEm = document.createElement('em');
      venueEm.textContent = pub.venue;
      venueEl.appendChild(venueEm);

      const extraParts = [];
      if (pub.volume) extraParts.push('Vol. ' + pub.volume);
      if (pub.issue) extraParts.push('No. ' + pub.issue);
      if (pub.pages) extraParts.push('pp. ' + pub.pages);
      extraParts.push(String(pub.year));

      venueEl.appendChild(document.createTextNode(' · ' + extraParts.join(', ')));
      body.appendChild(venueEl);

      const actions = document.createElement('div');
      actions.className = 'pub-actions no-print';

      const externalHref = pub.doi
        ? 'https://doi.org/' + encodeURIComponent(pub.doi).replace(/%2F/g, '/')
        : (pub.url || '');

      if (externalHref) {
        const linkEl = document.createElement('a');
        linkEl.className = 'btn-pub';
        linkEl.href = externalHref;
        linkEl.target = '_blank';
        linkEl.rel = 'noopener noreferrer';
        linkEl.textContent = pub.doi ? 'DOI ↗' : 'Link ↗';
        actions.appendChild(linkEl);
      }

      const bibBtn = document.createElement('button');
      bibBtn.type = 'button';
      bibBtn.className = 'btn-pub';
      bibBtn.textContent = 'BibTeX';
      bibBtn.setAttribute('aria-label', 'Show BibTeX citation for ' + pub.title);
      bibBtn.addEventListener('click', function () {
        openBibtexModal(pub, bibBtn);
      });
      actions.appendChild(bibBtn);

      li.appendChild(body);
      li.appendChild(actions);
      pubListEl.appendChild(li);
    });
  }

  async function loadPublications() {
    try {
      const response = await fetch('./data/publications.json', { cache: 'no-cache' });
      if (!response.ok) {
        throw new Error('HTTP ' + response.status);
      }
      const payload = await response.json();
      const items = Array.isArray(payload.publications) ? payload.publications : [];

      state.publications = items.slice().sort(function (a, b) {
        return (b.year || 0) - (a.year || 0);
      });

      populateYearFilter(state.publications);
      updateTypeCounts(state.publications);
      renderPublications();
    } catch (err) {
      if (pubStatusEl) {
        pubStatusEl.textContent = 'Unable to load data/publications.json.';
      }
      if (pubListEl) {
        pubListEl.innerHTML =
          '<li class="pub-empty">' +
          '<p>Could not fetch <code>data/publications.json</code>.</p>' +
          '<p>If you opened <code>index.html</code> directly via <code>file://</code>, start a local static server (e.g., <code>python3 -m http.server 8000</code>) or view the deployed GitHub Pages URL.</p>' +
          '</li>';
      }
    }
  }

  // Filter Event Listeners
  pubTypeButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.filterType = btn.getAttribute('data-type') || 'All';
      syncFilterControlsUI();
      renderPublications();
    });
  });

  if (pubYearSelect) {
    pubYearSelect.addEventListener('change', function () {
      state.filterYear = pubYearSelect.value;
      renderPublications();
    });
  }

  if (pubSearchInput) {
    pubSearchInput.addEventListener('input', function () {
      state.searchQuery = pubSearchInput.value;
      renderPublications();
    });
  }

  if (pubResetBtn) {
    pubResetBtn.addEventListener('click', function () {
      state.filterType = 'All';
      state.filterYear = 'All';
      state.filterTheme = 'All';
      state.searchQuery = '';
      syncFilterControlsUI();
      renderPublications();
    });
  }

  /* ------------------------------------------------------------------------
     BibTeX Builder & Accessible Modal
     ------------------------------------------------------------------------ */
  function buildBibtex(pub) {
    const entryType = pub.bibtexType || (pub.type === 'Conference' ? 'inproceedings' : pub.type === 'Dataset' ? 'misc' : 'article');
    const lines = ['@' + entryType + '{' + pub.id + ','];

    if (pub.authors && pub.authors.trim()) {
      lines.push('  author    = {' + pub.authors + '},');
    } else {
      lines.push('  % TODO: Add verified author list in data/publications.json');
      lines.push('  author    = {Dayanand V.},');
    }

    lines.push('  title     = {{' + pub.title + '}},');

    if (entryType === 'article') {
      lines.push('  journal   = {' + pub.venue + '},');
    } else if (entryType === 'inproceedings') {
      lines.push('  booktitle = {' + pub.venue + '},');
    } else {
      lines.push('  publisher = {' + pub.venue + '},');
    }

    if (pub.volume) lines.push('  volume    = {' + pub.volume + '},');
    if (pub.issue) lines.push('  number    = {' + pub.issue + '},');
    if (pub.pages) lines.push('  pages     = {' + pub.pages + '},');

    lines.push('  year      = {' + pub.year + '}' + (pub.doi || pub.url ? ',' : ''));

    if (pub.doi) {
      lines.push('  doi       = {' + pub.doi + '}' + (pub.url ? ',' : ''));
    } else {
      lines.push('  % TODO: Add verified DOI in data/publications.json');
    }

    if (pub.url) {
      lines.push('  url       = {' + pub.url + '}');
    }

    lines.push('}');
    return lines.join('\n');
  }

  function getFocusableInModal() {
    if (!modalBackdrop) return [];
    return Array.from(
      modalBackdrop.querySelectorAll('button:not([disabled]), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
    );
  }

  function openBibtexModal(pub, triggerEl) {
    if (!modalBackdrop) return;
    state.activeBibtexPub = pub;
    state.lastFocusedElement = triggerEl || document.activeElement;

    const bibtex = buildBibtex(pub);
    if (modalTitle) modalTitle.textContent = pub.title;
    if (modalCode) modalCode.textContent = bibtex;
    if (modalCopyStatus) modalCopyStatus.textContent = '';
    if (modalTodoHint) {
      modalTodoHint.hidden = Boolean(pub.doi && pub.authors);
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';

    if (modalCopyBtn) {
      modalCopyBtn.focus();
    }
  }

  function closeBibtexModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    state.activeBibtexPub = null;
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeBibtexModal);
  }

  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', function (event) {
      if (event.target === modalBackdrop) {
        closeBibtexModal();
      }
    });
  }

  document.addEventListener('keydown', function (event) {
    if (!modalBackdrop || modalBackdrop.hidden) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeBibtexModal();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = getFocusableInModal();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  if (modalCopyBtn) {
    modalCopyBtn.addEventListener('click', async function () {
      if (!modalCode) return;
      try {
        await copyText(modalCode.textContent);
        if (modalCopyStatus) modalCopyStatus.textContent = 'BibTeX copied to clipboard.';
        window.setTimeout(function () {
          if (modalCopyStatus) modalCopyStatus.textContent = '';
        }, 2200);
      } catch (e) {
        if (modalCopyStatus) modalCopyStatus.textContent = 'Copy failed. Select the text above manually.';
      }
    });
  }

  if (modalDownloadBtn) {
    modalDownloadBtn.addEventListener('click', function () {
      if (!state.activeBibtexPub || !modalCode) return;
      const blob = new Blob([modalCode.textContent + '\n'], { type: 'application/x-bibtex;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = (state.activeBibtexPub.id || 'citation') + '.bib';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  /* ------------------------------------------------------------------------
     Initialize
     ------------------------------------------------------------------------ */
  const initialTab = getTabFromHash();
  activateTab(initialTab, { updateHash: Boolean(window.location.hash) });
  loadPublications();
})();

