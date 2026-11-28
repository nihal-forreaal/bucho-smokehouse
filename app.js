/**
 * BUCHO Kozhikode — Interactive Storefront Script
 */

document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initCustomDropdowns();
  initReservation();
  initNavigation();
  initHeaderScroll();
  initScrollReveals();
  initCounterTicker();
  initMagneticButtons();
  initCopyrightYear();
});

/* ==========================================================================
   Menu Data & Rendering (Authentic BUCHO Kozhikode Offerings)
   ========================================================================== */
const MENU_ITEMS = [
  {
    id: 'smoked-beef-brisket',
    category: 'smoked',
    categoryLabel: '14-Hour Smoke',
    name: 'Smoked Beef Brisket',
    price: 520,
    desc: 'Slow-smoked beef brisket sliced tender with mashed potato, glazed vegetables, and warm tortillas.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'smoked-cheek-meat',
    category: 'smoked',
    categoryLabel: 'Signature Cut',
    name: 'Slow-Cooked Cheek Meat',
    price: 490,
    desc: 'Collagen-rich beef cheeks rendered gently in oak smoke until fork-tender with house glaze.',
    image: 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'pulled-beef-plate',
    category: 'smoked',
    categoryLabel: 'Pit Classic',
    name: 'Pulled Beef with Sides',
    price: 440,
    desc: 'Juicy pulled smoked beef finished in pan jus and served alongside roasted vegetables and bread.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'pulled-beef-sandwich',
    category: 'sandwiches',
    categoryLabel: 'Sandwich',
    name: 'Pulled Beef Sandwich',
    price: 320,
    desc: 'Shredded 14-hour smoked beef brisket stacked with aged cheddar, pickles, and smoked mayo.',
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'brisket-smash-burger',
    category: 'sandwiches',
    categoryLabel: 'Burger',
    name: 'Brisket Smash Burger',
    price: 360,
    desc: 'Seared beef smash patty topped with chopped smoked brisket, molten cheddar, and crisp onions.',
    image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'shrimp-tacos',
    category: 'sandwiches',
    categoryLabel: 'Tacos',
    name: 'Grilled Shrimp Tacos',
    price: 340,
    desc: 'Three warm tortillas filled with spiced coastal prawns, pickled slaw, and lime crema.',
    image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'chicken-steak',
    category: 'plates',
    categoryLabel: 'Grill Plate',
    name: 'Grilled Chicken Steak',
    price: 390,
    desc: 'Herb-seared chicken steak topped with pepper jus, sautéed veggies, and buttered mash.',
    image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'alfredo-pasta',
    category: 'plates',
    categoryLabel: 'Pasta',
    name: 'Creamy Alfredo Pasta',
    price: 330,
    desc: 'Fresh pasta coated in roasted garlic parmesan cream with cracked black pepper and herbs.',
    image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'brisket-tortilla-wrap',
    category: 'plates',
    categoryLabel: 'Tortilla Plate',
    name: 'Smoked Beef Tortilla',
    price: 350,
    desc: 'Warm grilled flour tortillas stuffed with shredded smoked brisket, salsa roja, and charred greens.',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'cheesy-garlic-bread',
    category: 'sides',
    categoryLabel: 'Side',
    name: 'Cheesy Garlic Bread',
    price: 190,
    desc: 'Crisp oven-toasted bread baked with garlic herb butter and golden melted cheese.',
    image: 'https://images.unsplash.com/photo-1619535860434-ba1d8fa12536?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'potato-wedges',
    category: 'sides',
    categoryLabel: 'Side',
    name: 'Seasoned Potato Wedges',
    price: 210,
    desc: 'Crisp skin-on potato wedges tossed in sea salt, smoked paprika, and dipping sauce.',
    image: 'https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?q=80&w=900&auto=format&fit=crop'
  },
  {
    id: 'house-kombucha',
    category: 'sides',
    categoryLabel: 'Beverage',
    name: 'House Kombucha & Iced Tea',
    price: 140,
    desc: 'Chilled small-batch fermented kombucha or house-brewed citrus iced tea.',
    image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=900&auto=format&fit=crop'
  }
];

function initMenu() {
  const menuGrid = document.getElementById('menuGrid');
  const menuCount = document.getElementById('menuCount');
  const tabs = document.querySelectorAll('.tab-btn');
  const sortWrap = document.getElementById('menuSortWrap');
  const sortTrigger = document.getElementById('sortTrigger');
  const sortMenu = document.getElementById('sortMenu');
  const sortLabel = document.getElementById('sortLabel');
  const sortOptions = document.querySelectorAll('.sort-option');
  if (!menuGrid) return;

  let currentCategory = 'all';
  let currentSort = 'featured';

  const sortDisplayNames = {
    'featured': 'Sort: Featured',
    'price-asc': 'Sort: Price: Low to High',
    'price-desc': 'Sort: Price: High to Low',
    'name-asc': 'Sort: Name: A–Z'
  };

  function render() {
    let filtered = currentCategory === 'all'
      ? [...MENU_ITEMS]
      : MENU_ITEMS.filter(item => item.category === currentCategory);

    // Apply active sort order
    if (currentSort === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'name-asc') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    if (menuCount) {
      menuCount.textContent = `${filtered.length} ${filtered.length === 1 ? 'dish' : 'dishes'}`;
    }

    menuGrid.innerHTML = filtered.map((item, index) => `
      <article class="menu-card" data-category="${item.category}" style="--i: ${index};">
        <div class="card-media">
          <img src="${item.image}" alt="${item.name}" loading="lazy" decoding="async">
        </div>
        <div class="card-body">
          <span class="card-category-label">${item.categoryLabel}</span>
          <div class="card-title-row">
            <h3 class="item-title">${item.name}</h3>
            <span class="item-price">₹${item.price}</span>
          </div>
          <p class="item-desc">${item.desc}</p>
        </div>
      </article>
    `).join('');
  }

  // Category tab listeners
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      currentCategory = tab.dataset.category;
      render();
    });
  });

  // Sort dropdown listeners
  if (sortTrigger && sortMenu && sortWrap) {
    function toggleSortMenu(open) {
      const willOpen = open !== undefined ? open : !sortWrap.classList.contains('is-open');
      sortWrap.classList.toggle('is-open', willOpen);
      sortTrigger.setAttribute('aria-expanded', String(willOpen));
    }

    sortTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSortMenu();
    });

    sortOptions.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const sortVal = opt.dataset.sort;
        currentSort = sortVal;

        sortOptions.forEach(o => {
          const isSelected = o === opt;
          o.classList.toggle('is-selected', isSelected);
          o.setAttribute('aria-selected', String(isSelected));
        });

        if (sortLabel) {
          sortLabel.textContent = sortDisplayNames[sortVal] || `Sort: ${sortVal}`;
        }

        render();
        toggleSortMenu(false);
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!sortWrap.contains(e.target)) {
        toggleSortMenu(false);
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sortWrap.classList.contains('is-open')) {
        toggleSortMenu(false);
        sortTrigger.focus();
      }
    });
  }

  render();
}

/* ==========================================================================
   Custom Accessible Dropdowns
   ========================================================================== */
function initCustomDropdowns() {
  const wraps = document.querySelectorAll('.custom-dropdown-wrap');

  function closeAll(except = null) {
    document.querySelectorAll('.custom-dropdown-wrap.is-open').forEach(w => {
      if (w === except) return;
      w.classList.remove('is-open');
      const trg = w.querySelector('.custom-dropdown-trigger');
      const mn = w.querySelector('.custom-dropdown-menu');
      if (trg) trg.setAttribute('aria-expanded', 'false');
      if (mn) mn.setAttribute('hidden', '');
    });
  }

  wraps.forEach(wrap => {
    const trigger = wrap.querySelector('.custom-dropdown-trigger');
    const menu = wrap.querySelector('.custom-dropdown-menu');
    const input = wrap.querySelector('input[type="hidden"]');
    const label = wrap.querySelector('.dropdown-current-label');
    const options = wrap.querySelectorAll('.custom-dropdown-option');

    if (!trigger || !menu || !input || !label) return;

    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !wrap.classList.contains('is-open');
      closeAll();
      if (willOpen) {
        wrap.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        menu.removeAttribute('hidden');
      }
    });

    options.forEach(opt => {
      opt.addEventListener('click', (e) => {
        e.stopPropagation();
        const value = opt.dataset.value;
        input.value = value;
        label.textContent = value;

        options.forEach(o => {
          o.classList.remove('is-selected');
          o.removeAttribute('aria-selected');
        });
        opt.classList.add('is-selected');
        opt.setAttribute('aria-selected', 'true');

        closeAll();
      });
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-dropdown-wrap')) {
      closeAll();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

/* ==========================================================================
   Table Reservation Form
   ========================================================================== */
function initReservation() {
  const form = document.getElementById('reservationForm');
  const dateInput = document.getElementById('resDate');

  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('resName').value.trim();
    const phone = document.getElementById('resPhone').value.trim();
    const guests = document.getElementById('resGuests').value;
    const date = document.getElementById('resDate').value;
    const time = document.getElementById('resTime').value;
    const notes = document.getElementById('resNotes')?.value.trim() || '';

    let text = `BUCHO TABLE RESERVATION\n`;
    text += `Name: ${name}\n`;
    text += `Phone: ${phone}\n`;
    text += `Guests: ${guests}\n`;
    text += `Date: ${date}\n`;
    text += `Time: ${time}\n`;
    if (notes) {
      text += `Notes: ${notes}\n`;
    }
    text += `\nPlease confirm availability at BUCHO, Beach Road, Kozhikode.`;

    const waPhone = '918848574077';
    const waUrl = `https://wa.me/${waPhone}?text=${encodeURIComponent(text)}`;

    showToast('Opening WhatsApp to confirm your reservation...');
    window.open(waUrl, '_blank');
  });
}

/* ==========================================================================
   Navigation & Scroll Spy
   ========================================================================== */
function initNavigation() {
  const toggle = document.getElementById('mobileToggle');
  const links = document.getElementById('navLinks');

  if (toggle && links) {
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('click', (e) => {
      if (links.classList.contains('open') && !e.target.closest('#navbar')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && links.classList.contains('open')) {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  const sections = document.querySelectorAll('section[id], div[id="location"]');
  window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset;
    sections.forEach(sec => {
      const sectionHeight = sec.offsetHeight;
      const sectionTop = sec.offsetTop - 120;
      const sectionId = sec.getAttribute('id');
      const navItem = document.querySelector(`.nav-links a[href="#${sectionId}"]`);

      if (navItem) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navItem.classList.add('active');
        } else {
          navItem.classList.remove('active');
        }
      }
    });
  });
}

/* ==========================================================================
   Toast Utility & Footer Year
   ========================================================================== */
let toastTimeout;
function showToast(msg) {
  const toast = document.getElementById('toastNotification');
  const msgEl = document.getElementById('toastMessage');
  if (!toast || !msgEl) return;

  msgEl.textContent = msg;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

function initCopyrightYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ==========================================================================
   Header Scroll Compression & Visual Depth
   ========================================================================== */
function initHeaderScroll() {
  const header = document.getElementById('navbar');
  if (!header) return;

  let ticking = false;
  const updateHeader = () => {
    if (window.scrollY > 30) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });

  updateHeader();
}

/* ==========================================================================
   Scroll-Triggered Editorial Reveals
   ========================================================================== */
function initScrollReveals() {
  // Pre-calculate stagger indexes for children of stagger containers
  document.querySelectorAll('.reveal-stagger').forEach(container => {
    Array.from(container.children).forEach((child, idx) => {
      child.style.setProperty('--delay', idx);
    });
  });

  const targets = document.querySelectorAll('.reveal, .reveal-stagger');
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  targets.forEach(el => observer.observe(el));
}

/* ==========================================================================
   Precision Stat Counter Ticker
   ========================================================================== */
function initCounterTicker() {
  const counters = document.querySelectorAll('.counter-num');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseFloat(el.dataset.target);
        if (isNaN(target)) return;

        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const duration = 1200; // ms
        const startTime = performance.now();

        function update(now) {
          const elapsed = now - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Quartic ease out
          const ease = 1 - Math.pow(1 - progress, 4);
          const current = (ease * target).toFixed(decimals);
          el.textContent = current;

          if (progress < 1) {
            requestAnimationFrame(update);
          } else {
            el.textContent = decimals > 0 ? target.toFixed(decimals) : target;
          }
        }

        requestAnimationFrame(update);
        obs.unobserve(el);
      }
    });
  }, { threshold: 0.25 });

  counters.forEach(c => observer.observe(c));
}

/* ==========================================================================
   Magnetic Button Physics
   ========================================================================== */
function initMagneticButtons() {
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!isFinePointer) return;

  const targets = document.querySelectorAll('.btn, .tab-btn, .brand-lockup');
  targets.forEach(el => el.classList.add('magnetic'));

  targets.forEach(el => {
    let bounds = null;
    let rafId = null;

    el.addEventListener('mouseenter', () => {
      bounds = el.getBoundingClientRect();
      el.style.transition = 'transform 0.12s ease-out';
    });

    el.addEventListener('mousemove', (e) => {
      if (!bounds) bounds = el.getBoundingClientRect();
      const x = e.clientX - (bounds.left + bounds.width / 2);
      const y = e.clientY - (bounds.top + bounds.height / 2);

      // Max magnetic pull ~ 6px for subtle editorial feel
      const pullX = Math.max(-6, Math.min(6, x * 0.16));
      const pullY = Math.max(-6, Math.min(6, y * 0.16));

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        el.style.setProperty('--mag-x', `${pullX}px`);
        el.style.setProperty('--mag-y', `${pullY}px`);
      });
    });

    el.addEventListener('mouseleave', () => {
      if (rafId) cancelAnimationFrame(rafId);
      el.style.transition = 'transform 0.35s cubic-bezier(0.16, 1, 0.3, 1)';
      el.style.setProperty('--mag-x', '0px');
      el.style.setProperty('--mag-y', '0px');
      setTimeout(() => {
        el.style.transition = '';
        bounds = null;
      }, 350);
    });
  });
}


