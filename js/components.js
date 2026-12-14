/* ==========================================================================
   ALELABS TECH - Shared Header, Search, Quote Drawer & Enterprise Footer
   ========================================================================== */
(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const brandSvg = (darkBg) => {
    const textColor = darkBg ? '#FFFFFF' : '#000000';
    const subColor = darkBg ? 'rgba(255,255,255,0.68)' : '#555863';
    const c1 = darkBg ? '#52525B' : '#000000';
    const c2 = darkBg ? '#71717A' : '#27272A';
    const c3 = darkBg ? '#A1A1AA' : '#52525B';
    const c4 = darkBg ? '#FFFFFF' : '#71717A';
    return `
      <svg width="34" height="22" viewBox="0 0 34 22" fill="none" aria-hidden="true">
        <rect x="0" y="6" width="4" height="10" rx="1" fill="${c1}"/>
        <rect x="7" y="4" width="4.5" height="14" rx="1" fill="${c2}"/>
        <rect x="14.5" y="2" width="5" height="18" rx="1" fill="${c3}"/>
        <path d="M23 2H28L33 20H28L23 2Z" fill="${c4}"/>
      </svg>
      <span class="wd-brand-wordmark" style="color:${textColor};">ALELABS<span style="color:${subColor};">TECH</span></span>
    `;
  };

  const navLinks = [
    { href: 'products.html', label: 'Products' },
    { href: 'service.html', label: 'Services' },
    { href: 'school-infrastructure.html', label: 'Schools' },
    { href: 'case-studies.html', label: 'Case Studies' },
    { href: 'maintenance.html', label: 'Maintenance' },
    { href: 'pricing.html', label: 'Pricing' },
    { href: 'contact.html', label: 'Contact' }
  ];

  function isActive(href) {
    if (href === currentPage) return 'active';
    if (
      href === 'service.html' &&
      ['service-cctv.html', 'service-networking.html', 'service-lab.html'].includes(currentPage)
    ) {
      return 'active';
    }
    return '';
  }

  const catalogSearchIndex = [
    { category: 'Service', title: 'CCTV Installation & 4K Surveillance', url: 'service-cctv.html' },
    { category: 'Service', title: 'Enterprise Networking & Wi-Fi 6', url: 'service-networking.html' },
    { category: 'Service', title: 'Computer Lab Setup (5–40 PCs)', url: 'service-lab.html' },
    { category: 'Service', title: 'Hikvision Biometric Access Control', url: 'contact.html#quote' },
    { category: 'Education', title: 'School Infrastructure | Labs, Campus Wi-Fi & Security', url: 'school-infrastructure.html' },
    { category: 'Support', title: 'Maintenance Contracts & SLA Retainers', url: 'maintenance.html' },
    { category: 'Proof', title: 'Case Studies & Before/After Installations', url: 'case-studies.html' },
    { category: 'Document', title: 'Alelabs Tech Company Profile (PDF Download)', url: 'Alelabs-Tech-Company-Profile.pdf' },
    { category: 'Solution', title: 'Computer Labs, Campus Networking & Security', url: 'solutions.html' },
    { category: 'Pricing', title: 'Pricing & Supplier Margin Policy (RWF)', url: 'pricing.html' },
    { category: 'Guide', title: '6-Step Service Process & Site Survey', url: 'guidelines.html' },
    { category: 'Hardware', title: 'AIR-AP1800AX: AX Wi-Fi 6 Access Point', url: 'products.html#wireless' },
    { category: 'Hardware', title: 'AIR-APO1200: Outdoor Dual-Band Access Point', url: 'products.html#wireless' },
    { category: 'Hardware', title: 'AIR-R3000AX: Wi-Fi 6 Cloud Router', url: 'products.html#wireless' },
    { category: 'Hardware', title: 'E1000-24P+4CF: 24FE Full PoE Switch', url: 'products.html#switches' },
    { category: 'Hardware', title: 'E2000-24GP+8CF: 24GE Full PoE+ Switch', url: 'products.html#switches' },
    { category: 'Hardware', title: 'E300-8GP+2SFP: 8GE Full PoE+ Switch', url: 'products.html#switches' },
    { category: 'Hardware', title: 'SFP-SM-1G: 1G SFP Fiber Module 1310nm', url: 'products.html#cabling' },
    { category: 'Hardware', title: 'CAB-CAT6UTP-1M: 1M Cat6 Patch Cable', url: 'products.html#cabling' },
    { category: 'Hardware', title: 'CAT6-RJ45-UTP: RJ45 Connector 100-Pack', url: 'products.html#cabling' }
  ];

  const topbarHTML = `
  <div id="spinner"><div class="wd-spinner"></div></div>
  <div class="wd-topbar">
    <div class="wd-topbar-inner">
      <div>
        Alelabs Tech Kigali: Certified CCTV, Enterprise Networking &amp; School Infrastructure.
        <a href="case-studies.html" class="ms-1">View Case Studies</a>
      </div>
      <div class="wd-topbar-right">
        <a href="Alelabs-Tech-Company-Profile.pdf" download="Alelabs-Tech-Company-Profile.pdf">Company Profile (PDF)</a>
        <span class="wd-topbar-sep">|</span>
        <a href="maintenance.html">Maintenance SLAs</a>
        <span class="wd-topbar-sep">|</span>
        <a href="products.html">Hardware Catalog</a>
      </div>
    </div>
  </div>
  <header class="wd-header" id="wdHeader">
    <div class="wd-nav-container">
      <a href="index.html" class="wd-brand" aria-label="Alelabs Tech Home">
        ${brandSvg(false)}
      </a>
      <ul class="wd-nav-links" id="wdNavLinks">
        ${navLinks.map(l => `<li><a href="${l.href}" class="${isActive(l.href)}">${l.label}</a></li>`).join('')}
      </ul>
      <div class="wd-nav-actions">
        <a href="contact.html" class="wd-icon-btn" title="Contact & Support" aria-label="Contact & Support">
          <i class="bi bi-person" style="font-size:19px;"></i>
        </a>
        <button type="button" class="wd-icon-btn" id="wdQuoteDrawerBtn" title="Quote List" aria-label="Open Quote List">
          <i class="bi bi-bag" style="font-size:17px;"></i>
          <span class="wd-quote-count empty" id="wdQuoteCount">0</span>
        </button>
        <button type="button" class="wd-icon-btn" id="wdSearchToggle" title="Search" aria-label="Search Products and Services">
          <i class="bi bi-search" style="font-size:16px;"></i>
        </button>
        <button type="button" class="wd-hamburger" id="wdHamburger" aria-label="Toggle Menu">
          <i class="bi bi-list" style="font-size:24px;"></i>
        </button>
      </div>
    </div>
    <div class="wd-search-bar" id="wdSearchBar" aria-hidden="true">
      <div class="wd-search-inner">
        <div class="wd-search-input-wrap">
          <i class="bi bi-search" style="font-size:18px;color:var(--wd-muted);"></i>
          <input type="search" id="wdSearchInput" class="wd-search-input" placeholder="Search CCTV, Wi-Fi 6 routers, PoE+ switches, computer labs, pricing..." autocomplete="off">
          <button type="button" class="wd-icon-btn" id="wdSearchClose" aria-label="Close Search">
            <i class="bi bi-x-lg" style="font-size:16px;"></i>
          </button>
        </div>
        <div class="wd-search-results" id="wdSearchResults"></div>
      </div>
    </div>
  </header>
  `;

  const drawerHTML = `
  <div class="wd-drawer-backdrop" id="wdQuoteBackdrop" aria-hidden="true">
    <div class="wd-drawer" role="dialog" aria-label="Hardware & Service Quote List">
      <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:16px;border-bottom:1px solid var(--wd-border);margin-bottom:20px;">
        <div>
          <h4 style="margin:0;font-size:18px;font-weight:700;">Quote Request List</h4>
          <span style="font-size:12.5px;color:var(--wd-muted);">Selected hardware &amp; packages</span>
        </div>
        <button type="button" class="wd-icon-btn" id="wdQuoteClose" aria-label="Close Quote List">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>
      <div id="wdQuoteItems" style="flex:1;display:flex;flex-direction:column;gap:12px;"></div>
      <div style="border-top:1px solid var(--wd-border);padding-top:18px;margin-top:20px;">
        <div style="display:flex;flex-direction:column;gap:10px;">
          <button type="button" id="wdDrawerWaBtn" class="wd-btn wd-btn-whatsapp" style="width:100%;">
            <i class="fab fa-whatsapp"></i> Send List via WhatsApp
          </button>
          <button type="button" id="wdDrawerEmailBtn" class="wd-btn wd-btn-black" style="width:100%;">
            <i class="bi bi-envelope"></i> Request Quote by Email
          </button>
          <button type="button" id="wdDrawerClearBtn" class="wd-btn wd-btn-outline-dark" style="width:100%;">
            Clear List
          </button>
        </div>
      </div>
    </div>
  </div>
  `;

  const footerHTML = `
  <footer class="wd-footer">
    <div class="wd-container">
      <div class="wd-footer-top">
        <a href="index.html" class="wd-brand" aria-label="Alelabs Tech">
          ${brandSvg(true)}
        </a>
        <div class="wd-footer-region">
          Service Region: <strong>Kigali &amp; Nationwide, Rwanda</strong>
        </div>
      </div>
      <div class="wd-footer-cols">
        <div>
          <h6>Services</h6>
          <ul class="wd-footer-list">
            <li><a href="service-cctv.html">CCTV &amp; Surveillance</a></li>
            <li><a href="service-networking.html">Enterprise Networking &amp; Wi-Fi</a></li>
            <li><a href="school-infrastructure.html">School Infrastructure &amp; Labs</a></li>
            <li><a href="maintenance.html">Maintenance Contracts &amp; SLAs</a></li>
            <li><a href="contact.html#quote">Biometric Access Control</a></li>
          </ul>
        </div>
        <div>
          <h6>Hardware &amp; Plans</h6>
          <ul class="wd-footer-list">
            <li><a href="products.html">All Hardware Products</a></li>
            <li><a href="products.html#wireless">Wi-Fi 6 Access Points</a></li>
            <li><a href="products.html#switches">Managed PoE+ Switches</a></li>
            <li><a href="products.html#cabling">Fiber &amp; Cat6 Cabling</a></li>
            <li><a href="pricing.html">RWF Pricing &amp; Margin Policy</a></li>
          </ul>
        </div>
        <div>
          <h6>Company &amp; Proof</h6>
          <ul class="wd-footer-list">
            <li><a href="case-studies.html">Detailed Case Studies</a></li>
            <li><a href="case-studies.html#before-after">Before &amp; After Gallery</a></li>
            <li><a href="Alelabs-Tech-Company-Profile.pdf" download="Alelabs-Tech-Company-Profile.pdf">Company Profile (PDF)</a></li>
            <li><a href="solutions.html">Alelabs for Business</a></li>
            <li><a href="guidelines.html">6-Step Service Process</a></li>
          </ul>
        </div>
        <div>
          <h6>Support</h6>
          <ul class="wd-footer-list">
            <li><a href="contact.html">Gisozi Office &amp; Support</a></li>
            <li><a href="maintenance.html">Preventative Care SLAs</a></li>
            <li><a href="contact.html#quote">60-Second Quote Request</a></li>
          </ul>
          <div class="wd-footer-support-box">
            <strong>Direct Support &amp; WhatsApp:</strong>
            <span class="tabular-nums">+250 788 612 171</span><br>
            <span>alelabssupport@gmail.com</span><br>
            <span>Mon – Sun: 8:00 AM – 7:00 PM CAT</span>
          </div>
          <div class="wd-footer-social">
            <a href="https://wa.me/250788612171" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
            <a href="mailto:alelabssupport@gmail.com" aria-label="Email"><i class="bi bi-envelope"></i></a>
            <a href="contact.html" aria-label="Office Location"><i class="bi bi-geo-alt"></i></a>
            <a href="Alelabs-Tech-Company-Profile.pdf" download="Alelabs-Tech-Company-Profile.pdf" aria-label="Download Company Profile"><i class="bi bi-file-earmark-arrow-down"></i></a>
          </div>
        </div>
      </div>
      <div class="wd-footer-bottom">
        <div class="wd-footer-legal">
          <a href="case-studies.html">Case Studies</a>
          <a href="school-infrastructure.html">School Infrastructure</a>
          <a href="maintenance.html">Maintenance Contracts</a>
          <a href="pricing.html">Pricing Policy</a>
          <a href="contact.html">Gisozi, Gasabo, Kigali</a>
        </div>
        <div>&copy; 2026 Alelabs Tech. All rights reserved.</div>
      </div>
    </div>
  </footer>
  `;

  document.body.insertAdjacentHTML('afterbegin', topbarHTML);
  document.body.insertAdjacentHTML('beforeend', drawerHTML + footerHTML);

  window.addEventListener('load', function () {
    setTimeout(function () {
      const s = document.getElementById('spinner');
      if (s) s.classList.add('hide');
    }, 220);
  });

  window.addEventListener('scroll', function () {
    const header = document.getElementById('wdHeader');
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 10);
    }
  });

  const hamburger = document.getElementById('wdHamburger');
  const navEl = document.getElementById('wdNavLinks');
  if (hamburger && navEl) {
    hamburger.addEventListener('click', function () {
      navEl.classList.toggle('open');
    });
  }

  const searchToggle = document.getElementById('wdSearchToggle');
  const searchBar = document.getElementById('wdSearchBar');
  const searchInput = document.getElementById('wdSearchInput');
  const searchResults = document.getElementById('wdSearchResults');
  const searchClose = document.getElementById('wdSearchClose');

  function renderSearchResults(query) {
    const q = (query || '').trim().toLowerCase();
    const matches = q
      ? catalogSearchIndex.filter(
          item => item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
        )
      : catalogSearchIndex.slice(0, 6);

    if (!matches.length) {
      searchResults.innerHTML = `<div style="grid-column:1/-1;padding:12px 0;color:var(--wd-muted);font-size:14px;">No matching services or hardware found. Try "CCTV", "Wi-Fi 6", "PoE", or "Lab".</div>`;
      return;
    }

    searchResults.innerHTML = matches
      .slice(0, 8)
      .map(
        m => `
      <a href="${m.url}" class="wd-search-item">
        <div class="wd-search-item-cat">${m.category}</div>
        <div class="wd-search-item-title">${m.title}</div>
      </a>
    `
      )
      .join('');
  }

  if (searchToggle && searchBar && searchInput) {
    searchToggle.addEventListener('click', function () {
      const isOpen = searchBar.classList.toggle('open');
      searchBar.setAttribute('aria-hidden', String(!isOpen));
      if (isOpen) {
        renderSearchResults('');
        setTimeout(() => searchInput.focus(), 50);
      }
    });
    searchClose.addEventListener('click', function () {
      searchBar.classList.remove('open');
      searchBar.setAttribute('aria-hidden', 'true');
    });
    searchInput.addEventListener('input', function () {
      renderSearchResults(searchInput.value);
    });
  }

  const STORAGE_KEY = 'alelabs_quote_items';
  function getQuoteItems() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    } catch {
      return [];
    }
  }
  function saveQuoteItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    renderQuoteDrawer();
  }

  window.alelabsAddToQuote = function (name, category) {
    const items = getQuoteItems();
    const existing = items.find(i => i.name === name);
    if (existing) {
      existing.qty += 1;
    } else {
      items.push({ name, category: category || 'Hardware', qty: 1 });
    }
    saveQuoteItems(items);
    openQuoteDrawer();
  };

  function renderQuoteDrawer() {
    const items = getQuoteItems();
    const badge = document.getElementById('wdQuoteCount');
    const container = document.getElementById('wdQuoteItems');
    const totalQty = items.reduce((sum, item) => sum + item.qty, 0);

    if (badge) {
      badge.textContent = String(totalQty);
      badge.classList.toggle('empty', totalQty === 0);
    }

    if (!container) return;
    if (!items.length) {
      container.innerHTML = `
        <div style="padding:32px 16px;text-align:center;background:var(--wd-surface);border-radius:10px;">
          <i class="bi bi-hdd-network" style="font-size:28px;color:var(--wd-muted);display:block;margin-bottom:10px;"></i>
          <p style="margin:0 0 14px;font-size:14px;color:var(--wd-muted);">Your quote list is empty. Browse our hardware catalog or packages to add items.</p>
          <a href="products.html" class="wd-btn wd-btn-black" style="font-size:13px;padding:9px 18px;">Browse Products</a>
        </div>
      `;
      return;
    }

    container.innerHTML = items
      .map(
        (item, idx) => `
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1px solid var(--wd-border);border-radius:8px;background:var(--wd-surface);">
        <div style="min-width:0;">
          <div style="font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:var(--wd-blue);font-weight:600;">${item.category}</div>
          <div style="font-family:var(--font-display);font-size:13.5px;font-weight:600;color:var(--wd-ink);">${item.name}</div>
        </div>
        <div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">
          <button type="button" data-qdec="${idx}" style="width:26px;height:26px;border:1px solid var(--wd-border);background:#fff;border-radius:4px;cursor:pointer;">-</button>
          <span class="tabular-nums" style="font-size:13px;font-weight:600;min-width:18px;text-align:center;">${item.qty}</span>
          <button type="button" data-qinc="${idx}" style="width:26px;height:26px;border:1px solid var(--wd-border);background:#fff;border-radius:4px;cursor:pointer;">+</button>
        </div>
      </div>
    `
      )
      .join('');

    container.querySelectorAll('[data-qdec]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-qdec'));
        const list = getQuoteItems();
        if (list[i].qty > 1) list[i].qty -= 1;
        else list.splice(i, 1);
        saveQuoteItems(list);
      });
    });
    container.querySelectorAll('[data-qinc]').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.getAttribute('data-qinc'));
        const list = getQuoteItems();
        list[i].qty += 1;
        saveQuoteItems(list);
      });
    });
  }

  const backdrop = document.getElementById('wdQuoteBackdrop');
  const openBtn = document.getElementById('wdQuoteDrawerBtn');
  const closeBtn = document.getElementById('wdQuoteClose');

  function openQuoteDrawer() {
    if (!backdrop) return;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    renderQuoteDrawer();
  }
  function closeQuoteDrawer() {
    if (!backdrop) return;
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  if (openBtn) openBtn.addEventListener('click', openQuoteDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeQuoteDrawer);
  if (backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeQuoteDrawer();
    });
  }

  document.getElementById('wdDrawerClearBtn')?.addEventListener('click', function () {
    saveQuoteItems([]);
  });

  document.getElementById('wdDrawerWaBtn')?.addEventListener('click', function () {
    const items = getQuoteItems();
    const lines = items.length
      ? items.map(i => `- ${i.name} (Qty: ${i.qty})`).join('\n')
      : 'General IT / Hardware Quote Inquiry';
    const msg = encodeURIComponent(`Hello Alelabs Tech! Please send a quote for:\n\n${lines}`);
    window.open('https://wa.me/250788612171?text=' + msg, '_blank', 'noopener,noreferrer');
  });

  document.getElementById('wdDrawerEmailBtn')?.addEventListener('click', function () {
    const items = getQuoteItems();
    const lines = items.length
      ? items.map(i => `- ${i.name} (Qty: ${i.qty})`).join('\n')
      : 'General IT / Hardware Quote Inquiry';
    const subject = encodeURIComponent('Alelabs Tech | Hardware & Installation Quote');
    const body = encodeURIComponent(`Hello Alelabs Tech Team,\n\nPlease provide a quote for:\n\n${lines}\n\nLocation: Kigali`);
    window.location.href = `mailto:alelabssupport@gmail.com?subject=${subject}&body=${body}`;
  });

  renderQuoteDrawer();
})();
