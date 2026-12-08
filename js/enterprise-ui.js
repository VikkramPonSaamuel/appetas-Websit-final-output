/* ═══════════════════════════════════════════════════════════════════════
   AEPTTAS TECHNOLOGIES — SHARED INTERACTIVE UI CONTROLS
   Mobile Navigation Drawer, Contact Form Validation, Solutions Modal
   ═══════════════════════════════════════════════════════════════════════ */

(function initEnterpriseUI() {
  // 1. Responsive Mobile Menu
  const toggleBtn = document.getElementById('nav-mobile-toggle');
  const drawer = document.getElementById('mobile-drawer');

  if (toggleBtn && drawer) {
    toggleBtn.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', String(isOpen));
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    drawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        drawer.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        drawer.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // 2. Contact Form Validation & Submission State
  const contactForm = document.getElementById('aepttas-contact-form');
  const feedbackEl = document.getElementById('contact-form-feedback');

  if (contactForm && feedbackEl) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      feedbackEl.className = 'form-feedback';
      feedbackEl.textContent = '';

      const name = (contactForm.querySelector('[name="name"]')?.value || '').trim();
      const email = (contactForm.querySelector('[name="email"]')?.value || '').trim();
      const topic = (contactForm.querySelector('[name="topic"]')?.value || '').trim();
      const message = (contactForm.querySelector('[name="message"]')?.value || '').trim();
      const submitBtn = contactForm.querySelector('button[type="submit"]');

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || name.length < 2) {
        feedbackEl.className = 'form-feedback error';
        feedbackEl.textContent = 'Please enter your full name (at least 2 characters).';
        return;
      }
      if (!email || !emailRegex.test(email)) {
        feedbackEl.className = 'form-feedback error';
        feedbackEl.textContent = 'Please enter a valid business or personal email address.';
        return;
      }
      if (!message || message.length < 10) {
        feedbackEl.className = 'form-feedback error';
        feedbackEl.textContent = 'Please provide a brief description of your inquiry (at least 10 characters).';
        return;
      }

      const originalText = submitBtn ? submitBtn.textContent : '';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Validating & Preparing...';
      }

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
        feedbackEl.className = 'form-feedback success';
        feedbackEl.textContent = `Thank you, ${name}. Your inquiry regarding "${topic || 'AEPTTAS Solutions'}" has been recorded locally for this session. You can also ask our Aegis AI assistant in the bottom-right corner for immediate product guidance.`;
        contactForm.reset();
      }, 450);
    });
  }

  // 3. Solutions Card Learn-More Modal (Homepage)
  const SOLUTIONS_DETAILS = {
    cybersecurity: {
      title: 'Cybersecurity Solutions',
      eyebrow: 'DOMAIN // SECURITY ENGINEERING',
      desc: 'Security-first architecture combining endpoint risk assessment, perimeter hardening, vulnerability intelligence, and caller/scam protection workflows.',
      points: [
        'Mobile endpoint security & APK risk assessment',
        'Vulnerability lookup (CVE & CERT-In advisories)',
        'Attack surface analysis & perimeter hardening concepts',
        'Caller intelligence & scam awareness workflows'
      ]
    },
    fullstack: {
      title: 'Full-Stack Development',
      eyebrow: 'DOMAIN // WEB & API SYSTEMS',
      desc: 'End-to-end web platforms and modular backend services built with modern JavaScript/TypeScript frontends, Python/FastAPI services, and structured relational databases.',
      points: [
        'REST API design with Python & FastAPI',
        'Structured persistence with PostgreSQL & SQLAlchemy',
        'Responsive, accessible web interfaces',
        'Serverless API proxy & cloud-ready routing'
      ]
    },
    mobile: {
      title: 'Mobile Application Development',
      eyebrow: 'DOMAIN // CROSS-PLATFORM MOBILE',
      desc: 'Cross-platform mobile applications engineered with React Native and TypeScript for responsive device-level interfaces and unified security workflows.',
      points: [
        'React Native 0.86 & React 19 UI architecture',
        'TypeScript-driven screen & navigation reliability',
        'Native file management, maps & geolocation integrations',
        'Parent-child QR pairing & safety workflows'
      ]
    },
    cloud: {
      title: 'Cloud Technology',
      eyebrow: 'DOMAIN // CLOUD & CONTAINERS',
      desc: 'Containerized backend architectures designed for portable deployment across modern cloud runtimes and managed hosting environments.',
      points: [
        'Docker containerization for reproducible services',
        'Google Cloud Run & Render deployment configurations',
        'Stateless API scaling & environment-based secrets',
        'Vercel frontend & serverless function integration'
      ]
    },
    ai: {
      title: 'AI and Intelligent Automation',
      eyebrow: 'DOMAIN // INTELLIGENT SYSTEMS',
      desc: 'Practical integration of generative AI assistants and automated analysis workflows to help users interpret security insights and navigate complex systems.',
      points: [
        'Gemini AI-powered Aegis assistant integration',
        'Automated heuristic classification & risk flagging',
        'Real-time telemetry console & guided triage',
        'Context-aware user assistance without exposing API keys'
      ]
    },
    engineering: {
      title: 'Software Engineering',
      eyebrow: 'DOMAIN // ARCHITECTURE & QUALITY',
      desc: 'Clean, modular software engineering focused on maintainability, clear separation of concerns, and reliable cross-layer communication.',
      points: [
        'Modular API routers & Pydantic schema validation',
        'Component-driven UI design systems',
        'Security-conscious data handling & access control',
        'Maintainable, documented codebases'
      ]
    }
  };

  const solModal = document.getElementById('solution-detail-modal');
  const solTitle = document.getElementById('sol-modal-title');
  const solEyebrow = document.getElementById('sol-modal-eyebrow');
  const solDesc = document.getElementById('sol-modal-desc');
  const solPoints = document.getElementById('sol-modal-points');
  const solClose = document.getElementById('sol-modal-close');

  if (solModal) {
    document.querySelectorAll('[data-solution-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-solution-key');
        const item = SOLUTIONS_DETAILS[key];
        if (!item) return;

        solEyebrow.textContent = item.eyebrow;
        solTitle.textContent = item.title;
        solDesc.textContent = item.desc;
        solPoints.innerHTML = item.points.map(p => `
          <li>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8e0ed0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;"><polyline points="20 6 9 17 4 12"></polyline></svg>
            <span>${p}</span>
          </li>
        `).join('');

        solModal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeSolModal = () => {
      solModal.classList.remove('open');
      document.body.style.overflow = '';
    };

    if (solClose) solClose.addEventListener('click', closeSolModal);
    solModal.addEventListener('click', (e) => {
      if (e.target === solModal) closeSolModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && solModal.classList.contains('open')) closeSolModal();
    });
  }

  // 4. Shared Shield XDR 8-Module Grid & Detail Modal (used on Homepage & Shield XDR page)
  const modules = window.SHIELD_XDR_MODULES || [];
  const moduleGrid = document.getElementById('modules-grid');
  const modalOverlay = document.getElementById('module-modal-overlay');

  if (modules.length && (moduleGrid || modalOverlay)) {
    const modEyebrow = document.getElementById('mod-modal-eyebrow');
    const modTitle = document.getElementById('mod-modal-title');
    const modScreen = document.getElementById('mod-modal-screen');
    const modDesc = document.getElementById('mod-modal-desc');
    const modFeatures = document.getElementById('mod-modal-features');
    const modNote = document.getElementById('mod-modal-note');
    const modMockup = document.getElementById('mod-modal-mockup');
    let currentIdx = 0;

    if (moduleGrid) {
      moduleGrid.innerHTML = modules.map((m, idx) => `
        <article class="module-card" tabindex="0" role="button" data-mod-index="${idx}" aria-label="Inspect ${m.title}">
          <div>
            <div class="module-card-top">
              <div class="module-icon-box">${m.iconSvg}</div>
              <span class="module-num">${m.num}</span>
            </div>
            <span class="module-screen-tag" title="${m.screen}">${m.screen}</span>
            <h3>${m.title}</h3>
            <p>${m.shortDesc}</p>
            <ul class="module-feature-preview">
              ${m.features.slice(0, 3).map(f => `<li>${f}</li>`).join('')}
            </ul>
          </div>
          <span class="module-explore-link">Inspect Module &rarr;</span>
        </article>
      `).join('');
    }

    function openModuleModal(idx) {
      if (!modalOverlay) return;
      currentIdx = (idx + modules.length) % modules.length;
      const m = modules[currentIdx];
      if (!m) return;

      modEyebrow.textContent = `${m.num} // SHIELD XDR`;
      modTitle.textContent = m.title;
      modScreen.textContent = m.screen;
      modDesc.textContent = m.fullDesc;
      modFeatures.innerHTML = m.features.map(f => `
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8e0ed0" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;margin-top:2px;"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>${f}</span>
        </li>
      `).join('');
      modNote.textContent = m.note;
      modMockup.innerHTML = m.mockupHtml;

      modalOverlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeModuleModal() {
      if (!modalOverlay) return;
      modalOverlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (moduleGrid) {
      moduleGrid.addEventListener('click', (e) => {
        const card = e.target.closest('[data-mod-index]');
        if (card) openModuleModal(Number(card.getAttribute('data-mod-index')));
      });
      moduleGrid.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          const card = e.target.closest('[data-mod-index]');
          if (card) {
            e.preventDefault();
            openModuleModal(Number(card.getAttribute('data-mod-index')));
          }
        }
      });
    }

    document.querySelectorAll('[data-open-module]').forEach(el => {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-open-module');
        const idx = modules.findIndex(m => m.id === id);
        if (idx !== -1) openModuleModal(idx);
      });
    });

    document.getElementById('mod-modal-close')?.addEventListener('click', closeModuleModal);
    document.getElementById('mod-modal-back')?.addEventListener('click', closeModuleModal);
    document.getElementById('mod-modal-prev')?.addEventListener('click', () => openModuleModal(currentIdx - 1));
    document.getElementById('mod-modal-next')?.addEventListener('click', () => openModuleModal(currentIdx + 1));
    modalOverlay?.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModuleModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay?.classList.contains('open')) closeModuleModal();
    });
  }
})();
