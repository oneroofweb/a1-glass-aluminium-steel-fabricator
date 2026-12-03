// Close mobile navbar menu on nav link click or outside click
const initMobileMenuClose = () => {
  const navCollapse = document.getElementById('primaryNav');
  const siteHeader = document.querySelector('.site-header');
  if (!navCollapse || !siteHeader || typeof bootstrap === 'undefined') {
    return;
  }

  const closeMenu = () => {
    if (navCollapse.classList.contains('show')) {
      bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
    }
  };

  const navLinks = navCollapse.querySelectorAll('.site-nav-link');
  navLinks.forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('click', (event) => {
    if (!siteHeader.contains(event.target)) {
      closeMenu();
    }
  });
};

// Show placeholder box cleanly when a local photo file has not been added yet
const initPhotoSlotFallbacks = () => {
  const images = document.querySelectorAll('img[data-photo-slot]');
  images.forEach((img) => {
    const slotId = img.getAttribute('data-photo-slot');
    const slotBox = slotId ? document.getElementById(slotId) : null;
    if (!slotBox) {
      return;
    }

    const showFallback = () => {
      img.classList.add('d-none');
      slotBox.classList.remove('d-none');
    };

    if (img.complete && img.naturalWidth === 0) {
      showFallback();
    } else {
      img.addEventListener('error', showFallback);
    }
  });
};

// Trigger category-fit animations (inspired by animat.io) when elements enter viewport
const initAnimations = () => {
  const items = document.querySelectorAll('[data-anim]');
  if (!items.length) {
    return;
  }

  const activateElement = (el) => {
    const delay = el.getAttribute('data-anim-delay');
    if (delay) {
      el.style.animationDelay = delay;
    }
    el.classList.add('anim-active');
  };

  if (!('IntersectionObserver' in window)) {
    items.forEach(activateElement);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          activateElement(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  items.forEach((item) => observer.observe(item));
};

// Filter work gallery cards by category
const initWorkFilters = () => {
  const buttons = document.querySelectorAll('[data-work-filter]');
  const items = document.querySelectorAll('.work-item');
  if (!buttons.length || !items.length) {
    return;
  }

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-work-filter');

      buttons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-pressed', 'true');

      items.forEach((item) => {
        const cat = item.getAttribute('data-work-cat');
        const show = filter === 'all' || cat === filter;
        item.classList.toggle('d-none', !show);
        if (show) {
          item.classList.remove('anim-active');
          void item.offsetWidth;
          item.classList.add('anim-active');
        }
      });
    });
  });
};

// Populate work preview lightbox modal on click
const initWorkModal = () => {
  const modal = document.getElementById('workPreviewModal');
  if (!modal) {
    return;
  }

  const titleEl = document.getElementById('workModalTitle');
  const catEl = document.getElementById('workModalCategory');
  const imgEl = document.getElementById('workModalImg');
  const specEl = document.getElementById('workModalSpec');
  const waEl = document.getElementById('workModalWhatsApp');

  modal.addEventListener('show.bs.modal', (event) => {
    const trigger = event.relatedTarget;
    if (!trigger) {
      return;
    }

    const title = trigger.getAttribute('data-work-title') || '';
    const cat = trigger.getAttribute('data-work-cat-label') || '';
    const imgSrc = trigger.getAttribute('data-work-img') || '';
    const spec = trigger.getAttribute('data-work-spec') || '';

    if (titleEl) {
      titleEl.textContent = title;
    }
    if (catEl) {
      catEl.textContent = cat;
    }
    if (imgEl) {
      imgEl.src = imgSrc;
      imgEl.alt = title;
    }
    if (specEl) {
      specEl.textContent = spec;
    }
    if (waEl) {
      const msg = encodeURIComponent(`Hello, I want an estimate for ${title}.`);
      waEl.href = `https://wa.me/918604202257?text=${msg}`;
    }
  });
};

// Validate estimate form and open formatted WhatsApp message
const initEstimateForm = () => {
  const form = document.getElementById('estimateForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) {
    return;
  }

  const showMessage = (text, isError) => {
    feedback.textContent = text;
    feedback.classList.remove('d-none', 'form-feedback-error', 'form-feedback-success');
    feedback.classList.add(isError ? 'form-feedback-error' : 'form-feedback-success');
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = document.getElementById('leadName').value.trim();
    const phone = document.getElementById('leadPhone').value.trim();
    const category = document.getElementById('leadCategory').value;
    const area = document.getElementById('leadArea').value.trim();
    const notes = document.getElementById('leadNotes').value.trim();

    if (!name) {
      showMessage('Please enter your name.', true);
      return;
    }

    const digits = phone.replace(/\D/g, '');
    if (digits.length < 10) {
      showMessage('Please enter a valid 10-digit mobile number.', true);
      return;
    }

    const lines = [
      'Hello *A One Glass Aluminium Steel Fabricator*,',
      '',
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      `*Work Category:* ${category}`
    ];

    if (area) {
      lines.push(`*Area:* ${area}`);
    }
    if (notes) {
      lines.push(`*Details:* ${notes}`);
    }

    const waUrl = `https://wa.me/918604202257?text=${encodeURIComponent(lines.join('\n'))}`;
    showMessage('Opening WhatsApp with your estimate request.', false);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });
};

// Keep footer copyright year current
const initFooterYear = () => {
  const yearEl = document.getElementById('footerYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenuClose();
  initPhotoSlotFallbacks();
  initAnimations();
  initWorkFilters();
  initWorkModal();
  initEstimateForm();
  initFooterYear();
});
