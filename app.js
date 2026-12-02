/**
 * Marble City Goa — Interactive Showroom & Slab Inquiry Controller
 * Centralized Contact Configuration + WhatsApp Integration + Mobile Safe Reveals
 */

const MARBLE_CITY_CONFIG = {
  brandName: 'Marble City',
  showroomAddress: 'Showroom & Slab Yard, NH-66, Porvorim, Bardez, Goa 403521',
  phoneDisplay: '+91 98XXX XXXXX',
  phoneTel: '+919800000000',       // Replace with your live phone number (with +91)
  whatsappNumber: '919800000000',   // Digits only (country code + number) for wa.me links
  email: 'info@marblecitygoa.com',
  defaultWhatsappMessage: 'Hello Marble City Goa, I would like to inquire about imported marble and stone slabs.'
};

document.addEventListener('DOMContentLoaded', () => {
  const buildWhatsappUrl = (message) => {
    const encoded = encodeURIComponent(message || MARBLE_CITY_CONFIG.defaultWhatsappMessage);
    return `https://wa.me/${MARBLE_CITY_CONFIG.whatsappNumber}?text=${encoded}`;
  };

  // Sync centralized phone, email, and WhatsApp links across header, drawer, FAB, and footer
  document.querySelectorAll('[data-phone-link="true"]').forEach(el => {
    el.setAttribute('href', `tel:${MARBLE_CITY_CONFIG.phoneTel}`);
  });
  document.querySelectorAll('[data-phone-display="true"]').forEach(el => {
    el.textContent = MARBLE_CITY_CONFIG.phoneDisplay;
  });
  document.querySelectorAll('[data-email-link="true"]').forEach(el => {
    el.setAttribute('href', `mailto:${MARBLE_CITY_CONFIG.email}`);
  });
  document.querySelectorAll('[data-email-display="true"]').forEach(el => {
    el.textContent = MARBLE_CITY_CONFIG.email;
  });
  document.querySelectorAll('[data-whatsapp-link="true"]').forEach(el => {
    const customMsg = el.getAttribute('data-whatsapp-text');
    el.setAttribute('href', buildWhatsappUrl(customMsg));
  });

  // 0. Prefers Reduced Motion & Lenis Momentum Scrolling
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lenisInstance = null;

  if (!prefersReducedMotion && typeof Lenis !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Smooth Anchor Scrolling with Lenis
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId && targetId !== '#') {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            e.preventDefault();
            lenisInstance.scrollTo(targetEl, { offset: 0, duration: 1.1 });
          }
        }
      });
    });
  }

  // 1. Mobile Menu Drawer (Half-Screen with Blurred Backdrop & Single Top-Right Close Button)
  const mobileToggle = document.querySelector('.nav-mobile-toggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileDrawerBackdrop = document.getElementById('mobileDrawerBackdrop');
  const drawerCloseTop = document.getElementById('drawerCloseTop');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  const closeMenuIfOpen = () => {
    if (mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      mobileDrawer.classList.remove('is-open');
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lenisInstance) lenisInstance.start();
    }
  };

  if (mobileToggle && mobileDrawer) {
    const toggleMenu = (isOpen) => {
      const open = typeof isOpen === 'boolean' ? isOpen : !mobileDrawer.classList.contains('is-open');
      mobileDrawer.classList.toggle('is-open', open);
      mobileToggle.setAttribute('aria-expanded', String(open));
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      document.body.style.overflow = open ? 'hidden' : '';
      if (lenisInstance) {
        if (open) lenisInstance.stop();
        else lenisInstance.start();
      }
    };

    mobileToggle.addEventListener('click', () => toggleMenu());

    if (mobileDrawerBackdrop) {
      mobileDrawerBackdrop.addEventListener('click', () => toggleMenu(false));
    }

    if (drawerCloseTop) {
      drawerCloseTop.addEventListener('click', () => toggleMenu(false));
    }

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => toggleMenu(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        toggleMenu(false);
      }
    });
  }

  // 2. Active Section Highlighting in Floating Nav
  const sections = document.querySelectorAll('main > section[id]');
  const navLinks = document.querySelectorAll('.nav-link-item');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const currentId = entry.target.getAttribute('id');
          navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === `#${currentId}`) {
              link.classList.add('is-current');
            } else {
              link.classList.remove('is-current');
            }
          });
        }
      });
    }, {
      rootMargin: '-30% 0px -60% 0px',
      threshold: 0
    });

    sections.forEach(section => sectionObserver.observe(section));
  }

  // 3. Philosophy Word-by-Word Reveal (#philosophy) — Reliable on Mobile & Fast Scroll
  const taglineBlock = document.getElementById('taglineBlock');
  const taglineWords = document.querySelectorAll('.tagline-word');
  let taglineActivated = false;

  const activateTaglineWords = () => {
    if (taglineActivated) return;
    taglineActivated = true;
    taglineWords.forEach((word, index) => {
      setTimeout(() => {
        word.classList.add('is-active');
      }, index * 32);
    });
  };

  if (prefersReducedMotion) {
    taglineWords.forEach(word => word.classList.add('is-active'));
  } else if (taglineBlock && taglineWords.length && 'IntersectionObserver' in window) {
    const blockObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
          activateTaglineWords();
          blockObserver.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -10px 0px',
      threshold: 0.05
    });

    blockObserver.observe(taglineBlock);
  } else {
    taglineWords.forEach(word => word.classList.add('is-active'));
  }

  // 3b. Progressive Scroll-Driven Reveal Observer — Never leaves tall sections hidden on mobile
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  const revealVisibleAndPassed = () => {
    const viewportBottom = window.innerHeight || document.documentElement.clientHeight;
    revealElements.forEach(el => {
      if (!el.classList.contains('is-revealed')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportBottom - 10) {
          el.classList.add('is-revealed');
        }
      }
    });
    if (taglineBlock && !taglineActivated) {
      const tRect = taglineBlock.getBoundingClientRect();
      if (tRect.top <= viewportBottom - 10) {
        activateTaglineWords();
      }
    }
  };

  if (prefersReducedMotion) {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  } else if (revealElements.length && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -10px 0px',
      threshold: 0.05
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Safety fallback listener during mobile momentum/fast scrolling
    let revealTicking = false;
    window.addEventListener('scroll', () => {
      if (!revealTicking) {
        window.requestAnimationFrame(() => {
          revealVisibleAndPassed();
          revealTicking = false;
        });
        revealTicking = true;
      }
    }, { passive: true });
    revealVisibleAndPassed();
  } else {
    revealElements.forEach(el => el.classList.add('is-revealed'));
  }

  // 4. Consultation / Book Showroom Visit Modal Management
  const modal = document.getElementById('consultationModal');
  const openTriggers = document.querySelectorAll('.open-consultation-trigger');
  const closeBtn = document.getElementById('closeDialogBtn');
  const consultationForm = document.getElementById('consultationForm');
  let previousActiveElement = null;

  const openDialog = (preselectScope) => {
    if (!modal) return;
    closeMenuIfOpen();
    previousActiveElement = document.activeElement;
    if (preselectScope) {
      const scopeSelect = document.getElementById('projectScope');
      if (scopeSelect && scopeSelect.querySelector(`option[value="${preselectScope}"]`)) {
        scopeSelect.value = preselectScope;
      }
    }
    modal.classList.add('is-active');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();
    const firstInput = modal.querySelector('input');
    if (firstInput) firstInput.focus();
  };

  const closeDialog = () => {
    if (!modal) return;
    modal.classList.remove('is-active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
    if (previousActiveElement && typeof previousActiveElement.focus === 'function') {
      previousActiveElement.focus();
    }
  };

  openTriggers.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openDialog();
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeDialog);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeDialog();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-active')) {
        closeDialog();
      }
    });
  }

  // 4b. Stone / Collection Documentation Lightbox Modal Management
  const collectionData = {
    'statuario': {
      title: 'Bookmatched Statuario Slabs',
      valuation: 'From ₹950/sqft',
      specs: '20mm Italian Carrara Statuario, mirror bookmatch, villa flooring & foyers',
      status: 'In Goa Stock',
      image: 'assets/marble_statuario.jpg',
      alt: 'Bookmatched Italian Statuario marble slabs inside a luxury Goan villa living room',
      structure: 'Direct Carrara, Italy select crystalline white marble blocks with bold grey-gold veining.',
      glazing: 'Diamond mirror-honed gloss (92+ GU) or satin leather finish with precision mitered joins.',
      foundation: '20mm architectural gauge stabilized with Italian vacuum epoxy and fiberglass mesh.',
      energy: 'Double-height living walls, formal foyers, master suites, and grand villa staircases.'
    },
    'onyx-travertine': {
      title: 'Honed Travertine & Onyx Walls',
      valuation: 'From ₹1,250/sqft',
      specs: 'Translucent backlit honey onyx & vein-cut travertine, feature cladding',
      status: 'In Goa Stock',
      image: 'assets/marble_onyx_travertine.jpg',
      alt: 'Backlit honey onyx centerpiece wall flanked by honed Roman travertine slabs',
      structure: 'Selected Iranian golden honey onyx and Tivoli Roman travertine quarried in consecutive lots.',
      glazing: 'Luminous backlit optical polish paired with open-pore or filled honed travertine textures.',
      foundation: '20mm calibrated translucent slab cut for even 2700K LED diffuser illumination.',
      energy: 'Backlit villa bar counters, double-height reception walls, spa sanctuaries, and powder rooms.'
    },
    'granite-quartzite': {
      title: 'Granite & Quartzite Countertops',
      valuation: 'From ₹680/sqft',
      specs: 'Honed Zimbabwe granite & Taj Mahal quartzite, waterfall kitchen islands',
      status: 'Custom CNC Cut',
      image: 'assets/marble_granite_kitchen.jpg',
      alt: 'Monolithic honed black granite and Taj Mahal quartzite kitchen waterfall countertop',
      structure: 'High-density Brazilian Taj Mahal quartzite, Black Zimbabwe granite, and architectural quartz.',
      glazing: 'Mohs 7 scratch-resistant matte honed, leathered, or glossy stain-proof finishes.',
      foundation: '20mm / 30mm CNC bridge-saw cut with mitered 45° waterfall aprons and undermount sink bowls.',
      energy: 'Chef kitchen islands, outdoor coastal barbecue decks, bar tops, and vanity suites.'
    }
  };

  const projectModal = document.getElementById('projectModal');
  const projectModalBackdrop = document.getElementById('projectModalBackdrop');
  const projectModalClose = document.getElementById('projectModalClose');
  const projectModalTitle = document.getElementById('projectModalTitle');
  const projectModalValuation = document.getElementById('projectModalValuation');
  const projectModalSpecs = document.getElementById('projectModalSpecs');
  const projectModalStatus = document.getElementById('projectModalStatus');
  const projectModalImage = document.getElementById('projectModalImage');
  const projectModalStructure = document.getElementById('projectModalStructure');
  const projectModalGlazing = document.getElementById('projectModalGlazing');
  const projectModalFoundation = document.getElementById('projectModalFoundation');
  const projectModalEnergy = document.getElementById('projectModalEnergy');
  const projectModalInquireBtn = document.getElementById('projectModalInquireBtn');
  const projectModalWhatsappBtn = document.getElementById('projectModalWhatsappBtn');
  const projectViewBtns = document.querySelectorAll('.project-view-btn');
  const footerProjectTriggers = document.querySelectorAll('.footer-project-trigger');
  let previousProjectTrigger = null;
  let activeProjectId = 'statuario';

  const openProjectModal = (projectId) => {
    if (!projectModal || !collectionData[projectId]) return;
    activeProjectId = projectId;
    const data = collectionData[projectId];

    if (projectModalTitle) projectModalTitle.textContent = data.title;
    if (projectModalValuation) projectModalValuation.textContent = data.valuation;
    if (projectModalSpecs) projectModalSpecs.textContent = data.specs;
    if (projectModalStatus) projectModalStatus.textContent = data.status;
    if (projectModalStructure) projectModalStructure.textContent = data.structure;
    if (projectModalGlazing) projectModalGlazing.textContent = data.glazing;
    if (projectModalFoundation) projectModalFoundation.textContent = data.foundation;
    if (projectModalEnergy) projectModalEnergy.textContent = data.energy;

    if (projectModalImage) {
      projectModalImage.src = data.image;
      projectModalImage.alt = data.alt || data.title;
    }

    if (projectModalWhatsappBtn) {
      const waText = `Hello Marble City Goa, I am interested in "${data.title}" (${data.valuation}). Could you share slab availability and pricing details?`;
      projectModalWhatsappBtn.setAttribute('href', buildWhatsappUrl(waText));
    }

    projectModal.classList.add('is-active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();

    const modalWindow = projectModal.querySelector('.project-modal-window');
    if (modalWindow) {
      modalWindow.scrollTop = 0;
    }

    if (projectModalClose) {
      projectModalClose.focus({ preventScroll: true });
    }
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('is-active');
    projectModal.setAttribute('aria-hidden', 'true');
    if (!modal || !modal.classList.contains('is-active')) {
      document.body.style.overflow = '';
      if (lenisInstance) lenisInstance.start();
    }
    if (previousProjectTrigger && typeof previousProjectTrigger.focus === 'function') {
      previousProjectTrigger.focus();
    }
  };

  projectViewBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      previousProjectTrigger = btn;
      openProjectModal(btn.dataset.projectId);
    });
  });

  // Allow footer lot links to open the corresponding collection modal directly after scrolling
  footerProjectTriggers.forEach(link => {
    link.addEventListener('click', (e) => {
      const pid = link.dataset.projectId;
      if (pid && collectionData[pid]) {
        e.preventDefault();
        previousProjectTrigger = link;
        openProjectModal(pid);
      }
    });
  });

  // Also make clicking project image box open documentation
  document.querySelectorAll('.project-card').forEach(card => {
    const imgBox = card.querySelector('.project-image-box');
    const pid = card.dataset.projectId;
    if (imgBox && pid) {
      imgBox.style.cursor = 'pointer';
      imgBox.addEventListener('click', () => {
        const btn = card.querySelector('.project-view-btn');
        previousProjectTrigger = btn || imgBox;
        openProjectModal(pid);
      });
    }
  });

  if (projectModalClose) {
    projectModalClose.addEventListener('click', closeProjectModal);
  }

  if (projectModalBackdrop) {
    projectModalBackdrop.addEventListener('click', closeProjectModal);
  }

  if (projectModalInquireBtn) {
    projectModalInquireBtn.addEventListener('click', () => {
      closeProjectModal();
      openDialog(activeProjectId);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal && projectModal.classList.contains('is-active')) {
      closeProjectModal();
    }
  });

  // 4c. Governance / Privacy / Terms Info Modal Management
  const infoContent = {
    provenance: {
      title: 'Quarry Provenance & QA',
      body: 'Every imported marble, onyx, granite, and quartzite bundle stocked at Marble City Goa includes block serial traceability, thickness calibration verification (20mm/30mm), and Italian vacuum resin-mesh stabilization for flexural strength.'
    },
    care: {
      title: 'Coastal Stone Care Guide',
      body: 'In Goa’s coastal humidity, clean natural marble and travertine with pH-neutral stone wash only: avoid vinegar, bleach, or acidic cleaners. We supply breathing fluorochemical sealers recommended every 18 to 24 months for wet bathrooms, bar counters, and pool surrounds.'
    },
    privacy: {
      title: 'Privacy Policy',
      body: 'Contact details submitted through Marble City Goa appointment forms or WhatsApp inquiries are used strictly to share slab availability, dry-lay visuals, and site quotations. Client contact records and architectural blueprints are never shared with third-party marketers.'
    },
    terms: {
      title: 'Terms of Engagement & Supply',
      body: 'Natural stone slabs display organic mineral veining unique to each quarry block; reserved lots are held upon confirmation for up to 14 days. CNC cut-to-size orders commence only after signed dimension sheets and digital bookmatch dry-lay sign-off.'
    }
  };

  const infoModal = document.getElementById('infoModal');
  const infoModalTitle = document.getElementById('infoModalTitle');
  const infoModalBody = document.getElementById('infoModalBody');
  const closeInfoModalBtn = document.getElementById('closeInfoModalBtn');
  const infoModalDoneBtn = document.getElementById('infoModalDoneBtn');
  const infoTriggers = document.querySelectorAll('.footer-info-trigger');
  let previousInfoTrigger = null;

  const openInfoModal = (infoId, triggerEl) => {
    if (!infoModal || !infoContent[infoId]) return;
    previousInfoTrigger = triggerEl || document.activeElement;
    if (infoModalTitle) infoModalTitle.textContent = infoContent[infoId].title;
    if (infoModalBody) infoModalBody.textContent = infoContent[infoId].body;
    infoModal.classList.add('is-active');
    infoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();
    if (closeInfoModalBtn) closeInfoModalBtn.focus();
  };

  const closeInfoModal = () => {
    if (!infoModal) return;
    infoModal.classList.remove('is-active');
    infoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
    if (previousInfoTrigger && typeof previousInfoTrigger.focus === 'function') {
      previousInfoTrigger.focus();
    }
  };

  infoTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openInfoModal(trigger.dataset.infoId, trigger);
    });
  });

  if (closeInfoModalBtn) closeInfoModalBtn.addEventListener('click', closeInfoModal);
  if (infoModalDoneBtn) infoModalDoneBtn.addEventListener('click', closeInfoModal);

  if (infoModal) {
    infoModal.addEventListener('click', (e) => {
      if (e.target === infoModal) closeInfoModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && infoModal.classList.contains('is-active')) {
        closeInfoModal();
      }
    });
  }

  // 5. Accessible Consultation Form Validation
  if (consultationForm) {
    const nameInput = document.getElementById('clientName');
    const emailInput = document.getElementById('clientEmail');
    const nameFeedback = document.getElementById('nameFeedback');
    const emailFeedback = document.getElementById('emailFeedback');
    const notesFeedback = document.getElementById('notesFeedback');

    consultationForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      nameFeedback.textContent = '';
      emailFeedback.textContent = '';
      notesFeedback.textContent = '';
      notesFeedback.className = 'form-feedback';

      if (!nameInput.value.trim()) {
        nameFeedback.textContent = 'Please provide your name or architectural firm.';
        isValid = false;
      }

      const contactVal = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phonePattern = /^[+\d][\d\s-]{7,}$/;
      if (!contactVal || (!emailPattern.test(contactVal) && !phonePattern.test(contactVal))) {
        emailFeedback.textContent = 'Please enter a valid email address or mobile number.';
        isValid = false;
      }

      if (isValid) {
        const submitBtn = consultationForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.textContent = 'Recording request...';

        setTimeout(() => {
          submitBtn.disabled = false;
          submitBtn.textContent = 'Request showroom appointment';
          notesFeedback.className = 'form-feedback is-success';
          notesFeedback.textContent = 'Showroom walkthrough request logged. Our Porvorim, Goa specialist team will confirm shortly.';
          consultationForm.reset();
          setTimeout(() => {
            closeDialog();
            notesFeedback.textContent = '';
          }, 3200);
        }, 700);
      }
    });
  }
});
