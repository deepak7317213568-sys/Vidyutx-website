/**
 * VIDYUTX — MAIN APPLICATION CONTROLLER
 * Renders all 16 official products, powers search, filtering, spec table,
 * detail modal, distribution map, and inquiry composer.
 */
(function () {
  'use strict';

  const OFFICIAL_WHATSAPP_NUMBER = '918277300066';
  const OFFICIAL_EMAIL = 'support@vidyutx.com';

  const products = Array.isArray(window.VIDYUTX_PRODUCTS) ? window.VIDYUTX_PRODUCTS : [];
  const productById = new Map(products.map((p) => [p.id, p]));

  const audioProducts = products.filter((p) => p.category === 'audio');
  const cableProducts = products.filter((p) => p.category === 'cables');

  // State
  let activeAudioFilter = 'all';
  let activeCableWatt = 'all';
  let cableSearchTerm = '';
  let activeTableFilter = 'all';
  let tableSearchTerm = '';

  // DOM References
  const audioGrid = document.getElementById('audioProductsGrid');
  const cableGrid = document.getElementById('cableProductsGrid');
  const cableResultsCount = document.getElementById('cableResultsCount');
  const cableEmptyState = document.getElementById('cableEmptyState');
  const cableSearchInput = document.getElementById('cableSearchInput');
  const cableSearchClear = document.getElementById('cableSearchClear');

  const specTableBody = document.getElementById('specTableBody');
  const tableEmptyState = document.getElementById('tableEmptyState');
  const tableSearchInput = document.getElementById('tableSearchInput');
  const tableSearchClear = document.getElementById('tableSearchClear');

  // Modal Instance & Elements
  const modalEl = document.getElementById('productDetailModal');
  const detailModal = modalEl && window.bootstrap ? new window.bootstrap.Modal(modalEl) : null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildProductCardHtml(product, index, colClass) {
    const specsHtml = product.cardHighlights
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join('');

    const delayMs = Math.min(index * 55, 330);

    return `
      <div class="${colClass}">
        <article class="vx-product-card vx-card-enter" style="animation-delay: ${delayMs}ms;">
          <div class="vx-card-top-meta">
            <span class="vx-card-highlight-badge">${escapeHtml(product.highlightBadge)}</span>
            <span class="vx-card-interface-badge">${escapeHtml(product.interfaceLabel)}</span>
          </div>

          <div
            class="vx-studio-frame vx-product-media"
            role="button"
            tabindex="0"
            data-open-product="${escapeHtml(product.id)}"
            aria-label="Inspect ${escapeHtml(product.name)}"
          >
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.name)}"
              loading="lazy"
            />
          </div>

          <h3 class="vx-product-title">${escapeHtml(product.name)}</h3>

          <div class="vx-product-mrp-row">
            <span class="vx-product-mrp">MRP ${escapeHtml(product.mrp)}</span>
            <span class="vx-warranty-chip">${escapeHtml(product.warrantyBadge)}</span>
          </div>

          <ul class="vx-product-spec-list">
            ${specsHtml}
          </ul>

          <div class="vx-card-footer">
            <button
              type="button"
              class="vx-view-details-btn"
              data-open-product="${escapeHtml(product.id)}"
            >
              <span>View Details</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14"></path>
                <path d="m12 5 7 7-7 7"></path>
              </svg>
            </button>
          </div>
        </article>
      </div>
    `;
  }

  function renderAudioProducts() {
    if (!audioGrid) return;
    const filtered = audioProducts.filter((item) => {
      if (activeAudioFilter === 'all') return true;
      return item.subCategory === activeAudioFilter;
    });

    audioGrid.innerHTML = filtered
      .map((product, idx) => buildProductCardHtml(product, idx, 'col-md-6 col-lg-4'))
      .join('');
  }

  function matchesQuery(product, query) {
    if (!query) return true;
    const q = query.trim().toLowerCase();
    const haystack = [
      product.name,
      product.tableName,
      product.categoryLabel,
      product.interfaceLabel,
      product.highlightBadge,
      product.tableKeySpec,
      product.mrp,
      product.specs.join(' ')
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  }

  function renderCableProducts() {
    if (!cableGrid) return;
    const filtered = cableProducts.filter((item) => {
      const wattOk = activeCableWatt === 'all' || item.wattageGroup === activeCableWatt;
      const queryOk = matchesQuery(item, cableSearchTerm);
      return wattOk && queryOk;
    });

    if (cableResultsCount) {
      cableResultsCount.textContent = `Showing ${filtered.length} of ${cableProducts.length} charging cables`;
    }

    if (filtered.length === 0) {
      cableGrid.innerHTML = '';
      if (cableEmptyState) cableEmptyState.classList.remove('d-none');
      return;
    }

    if (cableEmptyState) cableEmptyState.classList.add('d-none');
    cableGrid.innerHTML = filtered
      .map((product, idx) => buildProductCardHtml(product, idx, 'col-md-6 col-lg-4 col-xl-3'))
      .join('');
  }

  function renderSpecTable() {
    if (!specTableBody) return;

    const filtered = products.filter((item) => {
      let catOk = true;
      if (activeTableFilter === 'audio' || activeTableFilter === 'cables') {
        catOk = item.category === activeTableFilter;
      } else if (activeTableFilter !== 'all') {
        catOk = item.interfaceLabel === activeTableFilter;
      }
      return catOk && matchesQuery(item, tableSearchTerm);
    });

    if (filtered.length === 0) {
      specTableBody.innerHTML = '';
      if (tableEmptyState) tableEmptyState.classList.remove('d-none');
      return;
    }

    if (tableEmptyState) tableEmptyState.classList.add('d-none');
    specTableBody.innerHTML = filtered
      .map(
        (item) => `
        <tr
          tabindex="0"
          role="button"
          data-open-product="${escapeHtml(item.id)}"
          aria-label="View details for ${escapeHtml(item.tableName)}"
        >
          <td data-label="Product Name" class="vx-table-prod-name">${escapeHtml(item.tableName)}</td>
          <td data-label="Category / Interface" class="vx-table-cat">${escapeHtml(item.categoryLabel)}</td>
          <td data-label="Key Spec / Output" class="vx-table-spec">${escapeHtml(item.tableKeySpec)}</td>
          <td data-label="MRP" class="vx-table-mrp">${escapeHtml(item.mrp)}</td>
          <td data-label="Warranty"><span class="vx-table-warranty">${escapeHtml(item.warranty)}</span></td>
        </tr>
      `
      )
      .join('');
  }

  function openProductModal(productId) {
    const product = productById.get(productId);
    if (!product || !modalEl) return;

    document.getElementById('modalProductCategory').textContent =
      product.category === 'audio' ? `WIRELESS AUDIO • ${product.categoryLabel}` : `CHARGING CABLES • ${product.interfaceLabel}`;
    document.getElementById('modalProductTitle').textContent = product.name;

    const imgEl = document.getElementById('modalProductImg');
    imgEl.src = product.image;
    imgEl.alt = product.name;

    document.getElementById('modalProductMrp').textContent = product.mrp;
    document.getElementById('modalProductWarranty').textContent = product.warrantyBadge;

    const badgesEl = document.getElementById('modalProductBadges');
    badgesEl.innerHTML = `
      <span class="vx-card-highlight-badge">${escapeHtml(product.highlightBadge)}</span>
      <span class="vx-card-interface-badge">${escapeHtml(product.interfaceLabel)}</span>
    `;

    const specsEl = document.getElementById('modalProductSpecs');
    specsEl.innerHTML = product.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join('');

    const inquiryMsg = `Hello VidyutX Team, I am interested in dealer/retail details for ${product.name} (MRP ${product.mrp}).`;
    const waBtn = document.getElementById('modalWhatsappBtn');
    const emailBtn = document.getElementById('modalEmailBtn');

    waBtn.href = `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(inquiryMsg)}`;
    emailBtn.href = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent('Product Inquiry: ' + product.name)}&body=${encodeURIComponent(inquiryMsg)}`;

    if (detailModal) {
      detailModal.show();
    } else {
      modalEl.classList.add('show');
      modalEl.style.display = 'block';
      modalEl.removeAttribute('aria-hidden');
    }
  }

  function initFiltersAndSearch() {
    // Audio category filter buttons
    const audioFilterBtns = document.querySelectorAll('#audioFilters [data-audio-filter]');
    audioFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeAudioFilter = btn.dataset.audioFilter;
        audioFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderAudioProducts();
      });
    });

    // Cable wattage filter buttons
    const cableFilterBtns = document.querySelectorAll('#cableFilters [data-watt-filter]');
    cableFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCableWatt = btn.dataset.wattFilter;
        cableFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderCableProducts();
      });
    });

    // Cable search input
    if (cableSearchInput) {
      cableSearchInput.addEventListener('input', () => {
        cableSearchTerm = cableSearchInput.value;
        if (cableSearchClear) {
          cableSearchClear.classList.toggle('d-none', cableSearchTerm.length === 0);
        }
        renderCableProducts();
      });
    }

    if (cableSearchClear) {
      cableSearchClear.addEventListener('click', () => {
        cableSearchInput.value = '';
        cableSearchTerm = '';
        cableSearchClear.classList.add('d-none');
        renderCableProducts();
        cableSearchInput.focus();
      });
    }

    const resetCableBtn = document.getElementById('resetCableFiltersBtn');
    if (resetCableBtn) {
      resetCableBtn.addEventListener('click', () => {
        activeCableWatt = 'all';
        cableSearchTerm = '';
        if (cableSearchInput) cableSearchInput.value = '';
        if (cableSearchClear) cableSearchClear.classList.add('d-none');
        cableFilterBtns.forEach((b) => b.classList.toggle('active', b.dataset.wattFilter === 'all'));
        renderCableProducts();
      });
    }

    // Spec table category filter buttons
    const tableFilterBtns = document.querySelectorAll('#tableCategoryFilters [data-table-filter]');
    tableFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTableFilter = btn.dataset.tableFilter;
        tableFilterBtns.forEach((b) => b.classList.toggle('active', b === btn));
        renderSpecTable();
      });
    });

    // Spec table search input
    if (tableSearchInput) {
      tableSearchInput.addEventListener('input', () => {
        tableSearchTerm = tableSearchInput.value;
        if (tableSearchClear) {
          tableSearchClear.classList.toggle('d-none', tableSearchTerm.length === 0);
        }
        renderSpecTable();
      });
    }

    if (tableSearchClear) {
      tableSearchClear.addEventListener('click', () => {
        tableSearchInput.value = '';
        tableSearchTerm = '';
        tableSearchClear.classList.add('d-none');
        renderSpecTable();
        tableSearchInput.focus();
      });
    }

    const resetTableBtn = document.getElementById('resetTableFiltersBtn');
    if (resetTableBtn) {
      resetTableBtn.addEventListener('click', () => {
        activeTableFilter = 'all';
        tableSearchTerm = '';
        if (tableSearchInput) tableSearchInput.value = '';
        if (tableSearchClear) tableSearchClear.classList.add('d-none');
        tableFilterBtns.forEach((b) => b.classList.toggle('active', b.dataset.tableFilter === 'all'));
        renderSpecTable();
      });
    }
  }

  function initProductDelegation() {
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-open-product]');
      if (!trigger) return;
      openProductModal(trigger.dataset.openProduct);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const trigger = event.target.closest('[data-open-product]');
      if (!trigger || trigger.tagName === 'BUTTON') return;
      event.preventDefault();
      openProductModal(trigger.dataset.openProduct);
    });
  }

  function initDistributionMap() {
    const marketLabels = {
      karnataka: 'Karnataka • Belagavi HQ',
      maharashtra: 'Maharashtra • Regional Retail Network',
      noida: 'Noida, Uttar Pradesh • North India Footprint',
      delhi: 'Delhi • NCR Market Presence',
      mp: 'Madhya Pradesh • Central India Presence'
    };

    const marketButtons = document.querySelectorAll('#marketList [data-market]');
    const mapNodes = document.querySelectorAll('.vx-map-node[data-node]');
    const readout = document.getElementById('activeMarketReadout');

    function setActiveMarket(key) {
      marketButtons.forEach((btn) => btn.classList.toggle('active', btn.dataset.market === key));
      mapNodes.forEach((node) => node.classList.toggle('active', node.dataset.node === key));
      if (readout && marketLabels[key]) {
        readout.textContent = marketLabels[key];
      }
    }

    marketButtons.forEach((btn) => {
      btn.addEventListener('click', () => setActiveMarket(btn.dataset.market));
    });

    mapNodes.forEach((node) => {
      node.addEventListener('click', () => setActiveMarket(node.dataset.node));
    });
  }

  function initDealerInquiryComposer() {
    const form = document.getElementById('dealerInquiryForm');
    const statusEl = document.getElementById('dealerFormStatus');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const submitter = event.submitter;
      const channel = submitter && submitter.dataset.channel ? submitter.dataset.channel : 'whatsapp';

      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }

      const name = document.getElementById('inqName').value.trim();
      const city = document.getElementById('inqCity').value.trim();
      const interest = document.getElementById('inqInterest').value;
      const message = document.getElementById('inqMessage').value.trim();

      const formattedBody =
        `Hello VidyutX Team,\n` +
        `Name / Store: ${name}\n` +
        `City / State: ${city}\n` +
        `Interest: ${interest}\n` +
        `Inquiry: ${message}`;

      if (channel === 'email') {
        const mailUrl = `mailto:${OFFICIAL_EMAIL}?subject=${encodeURIComponent('VidyutX Dealer Inquiry — ' + name)}&body=${encodeURIComponent(formattedBody)}`;
        window.location.href = mailUrl;
        if (statusEl) {
          statusEl.textContent = 'Email draft opened in your mail client (static site: no backend form storage).';
          statusEl.classList.remove('d-none');
        }
      } else {
        const waUrl = `https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedBody)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        if (statusEl) {
          statusEl.textContent = 'WhatsApp inquiry opened in a new tab (static site: no backend form storage).';
          statusEl.classList.remove('d-none');
        }
      }
    });
  }

  function initMobileNavAutoClose() {
    const navCollapse = document.getElementById('navbarNav');
    if (!navCollapse || !window.bootstrap) return;

    navCollapse.addEventListener('click', (event) => {
      const link = event.target.closest('a.nav-link:not(.dropdown-toggle), a.dropdown-item, a.btn');
      if (!link) return;
      if (window.innerWidth < 1200 && navCollapse.classList.contains('show')) {
        const bsCollapse = window.bootstrap.Collapse.getOrCreateInstance(navCollapse);
        bsCollapse.hide();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderAudioProducts();
    renderCableProducts();
    renderSpecTable();
    initFiltersAndSearch();
    initProductDelegation();
    initDistributionMap();
    initDealerInquiryComposer();
    initMobileNavAutoClose();

    if (window.VidyutXAnimations) {
      window.VidyutXAnimations.init();
    }
  });
})();
