(() => {
  'use strict';

  const SERVICE_DATA = {
    'roofing-services': {
      title: 'ROOFING SERVICES',
      image: 'assets/hero-roofers.jpg',
      alt: 'Pitched slate roof replacement and lead work completed in Leeds',
      desc: 'Complete pitched and heritage roofing across Leeds and West Yorkshire. Whether you require a full roof replacement, ridge repointing, slate and concrete tiles, roof valleys, code-4 lead work, or a comprehensive drone roof survey, our NFRC competent roofers self-certify every project to UK building regulations.',
      chips: {
        'New Roofs': 'Full pitched roof replacements backed by our standard 20-year guarantee and breathable membrane systems.',
        'Ridges': 'Dry-fixed mechanical ridge systems and traditional lime-mortar ridge re-bedding to stop storm uplift.',
        'Slate & Tiles': 'Natural Welsh slate, Yorkshire stone slate, terracotta, and interlocking concrete tiles matched cleanly.',
        'Roof Valleys': 'GRP trough valleys and code-4 lead-lined valleys fabricated for heavy Pennine rainfall drainage.',
        'Lead Work': 'Bespoke chimney step flashing, aprons, box gutters, and dormer cheeks dressed to BS standards.',
        'Roof Surveys': 'Free homeowner aerial drone inspection and photographic defect report prior to any work.'
      }
    },
    'flat-roofing': {
      title: 'FLAT ROOFING',
      image: 'assets/service-flat-roof.jpg',
      alt: 'Seamless charcoal EPDM and GRP fibreglass flat roof extension with roof lantern',
      desc: 'Flat roof installation and repair is our speciality across Leeds. Minor repairs prevent costly structural timber damage—we install and maintain GRP fibreglass, EPDM rubber membranes, torch-on felt roofing, and glazed roof lanterns.',
      chips: {
        'Flat Roof Repairs': 'Rapid leak tracing, seam resealing, and blister patching on residential garages, porches, and extensions.',
        'GRP Roofing': 'Seamless, monolithic fibreglass roofs engineered for zero joints, UV stability, and 25+ year lifespan.',
        'EPDM Roofs': 'Single-sheet Firestone-grade EPDM rubber membranes resistant to extreme Leeds freeze-thaw cycles.',
        'Felt Roofing': 'Multi-layer high-performance SBS elastomeric torch-on felt systems with mineral cap sheets.',
        'Roof Lanterns': 'Insulated aluminium and thermally broken roof lanterns framed into bespoke flat roof openings.'
      }
    },
    guttering: {
      title: 'FASCIA, SOFFIT & GUTTERS',
      image: 'assets/service-guttering.jpg',
      alt: 'White uPVC fascia boards, vented soffits, and deep-flow black guttering along slate eaves',
      desc: 'Protect your rooflines, rafters, and masonry from rainwater damp with full-replacement uPVC fascias, ventilated soffits, and deep-flow or ogee guttering systems expertly aligned for optimal run-off.',
      chips: {
        'Fascia - Soffit - Guttering': 'Full-replacement Freefoam-grade fascia boards and ventilated soffits—never capped over rotten timber.',
        'Guttering Repairs': 'Clearing blockages, re-levelling sagging falls, and replacing perished union seals and brackets.',
        'New Guttering': 'Deep-flow, half-round, square-line, and ogee Floplast guttering and downpipe upgrades.'
      }
    },
    'roof-repairs': {
      title: '24-HOUR ROOF REPAIRS',
      image: 'assets/service-repairs.jpg',
      alt: 'Brick chimney repointing and dressed code-4 lead step flashing repair',
      desc: 'VOTED #1 in Leeds for responsive roof repairs. From slipped tiles and storm damage to chimney repointing and leaking valleys, call 0113 3470889 day or night for rapid emergency attendance and no-deposit repairs.',
      chips: {
        'Roof Repairs': 'Slipped slates, cracked clay tiles, valley leaks, and porous mortar repairs made watertight first visit.',
        'Emergency 24/7': 'Round-the-clock leak containment and emergency weatherproofing anywhere in Leeds & West Yorkshire.',
        'Chimney Repairs': 'Chimney stack repointing, cowl/cap fitting, flaunching renewal, and full lead flashing replacement.'
      }
    },
    'dry-verge': {
      title: 'DRY VERGE & VELUX SYSTEMS',
      image: 'assets/service-velux.jpg',
      alt: 'Recessed Velux roof windows and black dry verge caps along a pitched gable roof',
      desc: 'Upgrade crumbling mortar gables to maintenance-free mechanically fixed dry verge caps, and bring bright natural daylight into loft conversions with NFRC-certified Velux roof window installations.',
      chips: {
        'Dry Verge Systems': 'UV-stabilised interlocking gable end caps that lock verge tiles against gale-force winds and pests.',
        'Velux Window': 'Top-hung and centre-pivot Velux windows fitted cleanly from inside with weatherproof collar kits.'
      }
    }
  };

  const BLOG_POSTS = {
    replacement: {
      tag: 'New Roofs',
      date: 'Published Mar 28, 2025 · Leeds & District Roofing Group LTD',
      title: 'What is the roof replacement process in Leeds',
      paragraphs: [
        'A professional roof replacement begins with an unhurried inspection—including our complimentary drone survey for homeowners—followed by a clear, itemised quotation covering scaffolding, waste skips, breathable felt, treated timber battens, and chosen slates or tiles.',
        'Once scaffolding is erected safely, our specialists strip weathered coverings section by section, inspect rafters and eaves timbers, fit high-performance breathable membrane and tanalised battens, and never leave your roof exposed to unexpected Yorkshire rain.',
        'Finally, ridge tiles are mechanically dry-fixed or mortar-bedded, lead flashings are dressed around chimneys and valleys, and as an NFRC Competent Roofer we self-certify the installation to UK building regulations with a 20-year standard guarantee.'
      ]
    },
    chimney: {
      tag: 'Chimney Repairs',
      date: 'Published Mar 28, 2025 · Leeds & District Roofing Group LTD',
      title: 'Should my chimney pot have a cap on',
      paragraphs: [
        'Leaving an unused or open chimney pot uncapped invites rainwater straight down the flue, leading to internal damp patches, salt staining on chimney breasts, and frost spalling inside the brickwork.',
        'Installing the right ventilated chimney cap or cowl keeps out torrential rain, jackdaws, and squirrels while preserving vital airflow so moisture never condenses inside the stack.',
        'Always match the cap to the flue status: active solid-fuel or gas flues require certified rain cowls or birdguards rather than solid sealed caps. We inspect stacks and fit terracotta/metal cowls alongside chimney repointing and leadwork.'
      ]
    },
    insurance: {
      tag: 'Roof Damage',
      date: 'Published Mar 23, 2025 · Leeds & District Roofing Group LTD',
      title: 'Why Is My Insurance Company Refusing to Cover Roof Damage',
      paragraphs: [
        'UK home insurers strictly distinguish between sudden storm damage (high winds tearing off sound tiles or dislodging ridge lines) and gradual wear-and-tear such as perished mortar, corroded nails, or neglected cracked felt.',
        'Many claims fail simply because homeowners submit blurry ground-level photos without clear proof of recent storm uplift or hidden impact damage.',
        'Our free high-resolution drone roof surveys provide clear dated overhead imagery and an honest tradesperson report detailing exact storm-related faults versus routine maintenance, helping you communicate clearly with loss adjusters.'
      ]
    }
  };

  // Sticky Header & Scroll Progress
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress-bar');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    if (header) {
      header.classList.toggle('is-scrolled', scrollTop > 36);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      progressBar.style.transform = `scaleX(${ratio})`;
    }
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  // Reveal Animation Choreography
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const heroItems = document.querySelectorAll('.reveal-hero');
  heroItems.forEach((el, idx) => {
    if (prefersReduced) {
      el.classList.add('is-visible');
    } else {
      setTimeout(() => el.classList.add('is-visible'), 90 + idx * 90);
    }
  });

  const revealTargets = document.querySelectorAll('.reveal-up');
  const revealAllVisibleOrPassed = () => {
    const vh = window.innerHeight || 900;
    revealTargets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 40) {
        el.classList.add('is-visible');
      }
    });
  };
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealTargets.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px 40px 0px' }
    );
    revealTargets.forEach((el) => observer.observe(el));
    window.addEventListener('scroll', revealAllVisibleOrPassed, { passive: true });
    revealAllVisibleOrPassed();
    // Ensure sections jumped to via hash links reveal immediately
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', () => {
        const id = anchor.getAttribute('href').slice(1);
        const target = id ? document.getElementById(id) : null;
        if (target) {
          target.querySelectorAll('.reveal-up').forEach((el) => el.classList.add('is-visible'));
        }
      });
    });
  }

  // Mobile Menu Drawer
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', String(!isOpen));
      mobileDrawer.hidden = isOpen;
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileToggle.setAttribute('aria-expanded', 'false');
        mobileDrawer.hidden = true;
      });
    });
  }

  // Interactive Dark Service Showcase (01-05)
  const serviceTabs = document.querySelectorAll('.service-tab');
  const sdTitle = document.getElementById('sd-title');
  const sdImage = document.getElementById('sd-image');
  const sdChips = document.getElementById('sd-chips');
  const sdSubDetail = document.getElementById('sd-sub-detail');
  const sdDesc = document.getElementById('sd-desc');

  function activateService(serviceKey, subTargetLabel) {
    const data = SERVICE_DATA[serviceKey];
    if (!data) return;

    serviceTabs.forEach((tab) => {
      const active = tab.dataset.service === serviceKey;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
    });

    if (sdTitle) sdTitle.textContent = data.title;
    if (sdImage) {
      sdImage.src = data.image;
      sdImage.alt = data.alt;
    }
    if (sdDesc) sdDesc.textContent = data.desc;

    if (sdChips) {
      sdChips.innerHTML = '';
      const entries = Object.entries(data.chips);
      let matchedAny = false;

      entries.forEach(([label, detail], index) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'service-chip';
        btn.textContent = label;
        const isMatch = subTargetLabel
          ? label.toLowerCase() === subTargetLabel.toLowerCase()
          : index === 0;
        if (isMatch) {
          btn.classList.add('is-selected');
          matchedAny = true;
          if (sdSubDetail) sdSubDetail.textContent = `${label}: ${detail}`;
        }
        btn.addEventListener('click', () => {
          sdChips.querySelectorAll('.service-chip').forEach((c) => c.classList.remove('is-selected'));
          btn.classList.add('is-selected');
          if (sdSubDetail) sdSubDetail.textContent = `${label}: ${detail}`;
        });
        sdChips.appendChild(btn);
      });

      if (!matchedAny && entries.length && sdSubDetail) {
        sdChips.firstElementChild.classList.add('is-selected');
        sdSubDetail.textContent = `${entries[0][0]}: ${entries[0][1]}`;
      }
    }
  }

  serviceTabs.forEach((tab) => {
    tab.addEventListener('click', () => activateService(tab.dataset.service));
  });

  // Wire Header Dropdowns & Footer Service Links cleanly into Service Tabs
  document.querySelectorAll('[data-service-target]').forEach((link) => {
    link.addEventListener('click', () => {
      const serviceKey = link.dataset.serviceTarget;
      const subTarget = link.dataset.subTarget;
      activateService(serviceKey, subTarget);
    });
  });

  activateService('roofing-services', 'New Roofs');

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-trigger');
    const panel = item.querySelector('.faq-panel');
    const icon = item.querySelector('.faq-icon');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');
      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-trigger');
        const otherPanel = other.querySelector('.faq-panel');
        const otherIcon = other.querySelector('.faq-icon');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.hidden = true;
        if (otherIcon) otherIcon.textContent = '+';
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.hidden = false;
        if (icon) icon.textContent = '−';
      }
    });
  });

  // Blog Guide Modal
  const modal = document.getElementById('blog-modal');
  const modalTag = document.getElementById('modal-tag');
  const modalTitle = document.getElementById('modal-title');
  const modalDate = document.getElementById('modal-date');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');
  const modalCta = document.getElementById('modal-cta');

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll('.blog-read-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const post = BLOG_POSTS[btn.dataset.post];
      if (!post || !modal) return;
      modalTag.textContent = post.tag;
      modalTitle.textContent = post.title;
      modalDate.textContent = post.date;
      modalBody.innerHTML = post.paragraphs.map((p) => `<p>${p}</p>`).join('');
      modal.hidden = false;
    });
  });

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCta) modalCta.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !modal.hidden) closeModal();
    });
  }

  // Exact Get In Touch Quote Form Validation & Feedback
  const quoteForm = document.getElementById('quote-form');
  const emailInput = document.getElementById('email');
  const emailError = document.getElementById('email-error');
  const formFeedback = document.getElementById('form-feedback');

  if (quoteForm && emailInput && emailError && formFeedback) {
    emailInput.addEventListener('input', () => {
      emailError.textContent = '';
    });

    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      emailError.textContent = '';
      formFeedback.hidden = true;

      const emailVal = emailInput.value.trim();
      const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);
      if (!emailVal || !emailOk) {
        emailError.textContent = 'Please enter a valid email address so we can send your quote.';
        emailInput.focus();
        return;
      }

      const firstName = (document.getElementById('first-name')?.value || '').trim();
      const caller = firstName ? `${firstName}, thank` : 'Thank';
      formFeedback.textContent = `${caller} you for your enquiry. Our Leeds roofing team will contact you promptly—for 24-hour emergencies please call 0113 3470 889 or 07703 859567.`;
      formFeedback.hidden = false;
      quoteForm.reset();
    });
  }

  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
