// Good Home BN — Main JS

document.addEventListener('DOMContentLoaded', () => {

  // ---- Mobile nav ----
  const hamburger = document.getElementById('hamburger');
  const overlay = document.getElementById('mobile-nav-overlay');
  const closeBtn = document.getElementById('mobile-nav-close');

  hamburger?.addEventListener('click', () => overlay.classList.add('open'));
  closeBtn?.addEventListener('click', () => overlay.classList.remove('open'));
  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
  });

  // ---- Sticky header shadow ----
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
      header.style.boxShadow = '0 1px 12px rgba(0,0,0,0.08)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  // ---- Toast helper ----
  const toast = document.createElement('div');
  toast.id = 'site-toast';
  document.body.appendChild(toast);

  let toastTimer = null;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  function scrollToSection(selector, label) {
    const target = document.querySelector(selector);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (label) showToast(label);
  }

  const detailModal = document.getElementById('detail-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalText = document.getElementById('modal-text');
  const modalCategory = document.getElementById('modal-category');

  function openDetailModal(title, text, category = 'Room Inspiration') {
    if (!detailModal || !modalTitle || !modalText || !modalCategory) return;
    modalCategory.textContent = category;
    modalTitle.textContent = title;
    modalText.textContent = text;
    detailModal.classList.add('open');
    detailModal.setAttribute('aria-hidden', 'false');
  }

  function closeDetailModal() {
    if (!detailModal) return;
    detailModal.classList.remove('open');
    detailModal.setAttribute('aria-hidden', 'true');
  }

  modalClose?.addEventListener('click', closeDetailModal);
  detailModal?.addEventListener('click', (e) => {
    if (e.target === detailModal) closeDetailModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDetailModal();
  });

  document.querySelectorAll('a[href^="#"]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href === '#') return;
    const target = document.querySelector(href);
    if (!target) return;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast(`Opening ${link.textContent.trim()} section.`);
    });
  });

  // ---- Search / wishlist / cart ----
  const wishlistBtn = document.querySelector('.header-actions .icon-btn[aria-label="Wishlist"]');
  const cartBtn = document.querySelector('.header-actions .cart-btn');
  const cartCount = document.querySelector('.cart-count');
  const searchForm = document.getElementById('header-search-form');
  const searchInput = document.getElementById('search-input');

  let cartItems = Number(cartCount?.textContent || 0);

  searchForm?.addEventListener('submit', () => {
    const q = searchInput.value.trim();
    if (q) {
      showToast(`Searching for "${q}"…`);
      searchInput.value = '';
    }
  });

  wishlistBtn?.addEventListener('click', () => {
    showToast('Tap the heart on any product to save it to your wishlist.');
  });

  cartBtn?.addEventListener('click', () => {
    cartItems += 1;
    if (cartCount) cartCount.textContent = String(cartItems);
    showToast('An item was added to your cart.');
  });

  // ---- Wishlist toggle ----
  document.querySelectorAll('.wishlist-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = btn.classList.toggle('active');
      const svg = btn.querySelector('svg');
      if (isActive) {
        svg.setAttribute('fill', '#1a1a1a');
        showToast('Added to wishlist.');
      } else {
        svg.setAttribute('fill', 'none');
        showToast('Removed from wishlist.');
      }
    });
  });

  // ---- Hero and promo actions ----
  const heroShop = document.querySelector('.hero-cta .btn-primary');
  const heroExplore = document.querySelector('.hero-cta .btn-outline');
  const promoBtn = document.querySelector('.promo-banner .btn-white');
  const viewAllButtons = document.querySelectorAll('.view-all');

  heroShop?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToSection('.products', 'Browse our latest new arrivals.');
  });

  heroExplore?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToSection('.categories', 'Explore style-led room collections.');
  });

  promoBtn?.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToSection('.products', 'Shop sale and selected favourites.');
  });

  viewAllButtons.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const section = link.closest('.section');
      const label = section?.querySelector('.section-title')?.textContent || 'Continue browsing';
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
        showToast(`Viewing all ${label.trim()}.`);
      } else {
        showToast('Opening more inspiration.');
      }
    });
  });



  document.querySelectorAll('.inspo-card').forEach(card => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const tag = card.querySelector('.inspo-tag')?.textContent?.trim() || 'Inspiration';
      const title = card.querySelector('.inspo-overlay h3')?.textContent?.trim() || 'Explore this style.';
      const detail = `A ${tag.toLowerCase()} scene that pairs natural materials with calm tones for a thoughtful home.`;
      showToast(`${tag} — ${title}`);
      openDetailModal(title, detail, tag);
    });
  });

  // ---- Generic placeholder anchors ----
  document.querySelectorAll('a[href="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const isCategory = link.classList.contains('cat-card');
      const isInspo = link.classList.contains('inspo-card');
      const isPrimary = link.classList.contains('btn-primary');
      const isOutline = link.classList.contains('btn-outline');
      const isWhite = link.classList.contains('btn-white');

      if (!isCategory && !isInspo && !isPrimary && !isOutline && !isWhite) {
        e.preventDefault();
        showToast('Good Home BN is updating this section soon.');
      }
    });
  });

  // ---- Newsletter form ----
  const form = document.querySelector('.newsletter-form');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (input.value.includes('@')) {
      input.value = '';
      input.placeholder = 'Thanks for subscribing!';
      showToast('You’re on the list for new arrivals and inspirations.');
      setTimeout(() => { input.placeholder = 'Your email address'; }, 3000);
    } else {
      showToast('Please enter a valid email address.');
    }
  });

});
