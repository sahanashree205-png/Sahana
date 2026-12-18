/* ==========================================================================
   SAHANA SHREE C N — PORTFOLIO INTERACTIVITY
   Pure Vanilla JavaScript (ES6+, No frameworks or external libraries)
   ========================================================================== */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndNavigation();
  initMobileMenu();
  initScrollReveal();
  initBackToTop();
  initInteractiveButtons();
  initProjectAndPlaceholderLinks();
  initResumeDownload();
  initContactForm();
  initFooterYear();
});

/* --------------------------------------------------------------------------
   Toast Notification Helper
   -------------------------------------------------------------------------- */
let toastTimer = null;

function showToast(message, duration = 4200) {
  const toast = document.getElementById('toast-banner');
  if (!toast) return;

  toast.textContent = message;
  toast.hidden = false;

  requestAnimationFrame(() => {
    toast.classList.add('is-visible');
  });

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => {
      if (!toast.classList.contains('is-visible')) {
        toast.hidden = true;
      }
    }, 300);
  }, duration);
}

/* --------------------------------------------------------------------------
   1. Sticky Header, Smooth Scrolling & Active Navigation Highlighting
   -------------------------------------------------------------------------- */
function initHeaderAndNavigation() {
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  const setScrolledState = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 24);
  };

  setScrolledState();
  window.addEventListener('scroll', setScrolledState, { passive: true });

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-section') === sectionId;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  // Smooth scrolling for all internal hash links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      event.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // Update active highlight immediately on click
      const cleanId = targetId.slice(1);
      if (sections.some((sec) => sec.id === cleanId)) {
        setActiveLink(cleanId);
      }
    });
  });

  // Active section detection while scrolling
  const updateActiveSection = () => {
    const headerHeight = header ? header.offsetHeight : 76;
    const scrollPos = window.scrollY + headerHeight + 120;

    // If user is near the very bottom of the page, highlight Contact
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      const lastSection = sections[sections.length - 1];
      if (lastSection) setActiveLink(lastSection.id);
      return;
    }

    let currentId = sections[0]?.id || 'home';
    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }
    setActiveLink(currentId);
  };

  updateActiveSection();
  window.addEventListener('scroll', updateActiveSection, { passive: true });
}

/* --------------------------------------------------------------------------
   2. Mobile Hamburger Menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const hamburgerBtn = document.getElementById('hamburger-btn');
  const primaryNav = document.getElementById('primary-nav');
  if (!hamburgerBtn || !primaryNav) return;

  const navInteractiveItems = primaryNav.querySelectorAll('a');

  const setMenuState = (open) => {
    hamburgerBtn.classList.toggle('is-open', open);
    primaryNav.classList.toggle('is-open', open);
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    hamburgerBtn.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = primaryNav.classList.contains('is-open');
    setMenuState(!isOpen);
  });

  navInteractiveItems.forEach((item) => {
    item.addEventListener('click', () => {
      if (primaryNav.classList.contains('is-open')) {
        setMenuState(false);
      }
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && primaryNav.classList.contains('is-open')) {
      setMenuState(false);
      hamburgerBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && primaryNav.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
}

/* --------------------------------------------------------------------------
   3. Scroll Reveal Animations (IntersectionObserver)
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  if (!('IntersectionObserver' in window)) {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   4. Back to Top Button
   -------------------------------------------------------------------------- */
function initBackToTop() {
  const backToTopBtn = document.getElementById('back-to-top');
  if (!backToTopBtn) return;

  const toggleVisibility = () => {
    backToTopBtn.classList.toggle('is-visible', window.scrollY > 420);
  };

  toggleVisibility();
  window.addEventListener('scroll', toggleVisibility, { passive: true });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* --------------------------------------------------------------------------
   5. Interactive Button Ripple Effects
   -------------------------------------------------------------------------- */
function initInteractiveButtons() {
  const buttons = document.querySelectorAll('.btn');

  buttons.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = event.clientX ? event.clientX - rect.left - size / 2 : rect.width / 2 - size / 2;
      const y = event.clientY ? event.clientY - rect.top - size / 2 : rect.height / 2 - size / 2;

      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;

      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());
    });
  });
}

/* --------------------------------------------------------------------------
   6. Project Card Interactions & Editable Placeholder Link Handling
   -------------------------------------------------------------------------- */
function initProjectAndPlaceholderLinks() {
  // Project card interactive keyboard focus / subtle spotlight feedback
  const projectCards = document.querySelectorAll('.project-card');
  projectCards.forEach((card) => {
    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const xPct = ((event.clientX - rect.left) / rect.width) * 100;
      const yPct = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.background = `radial-gradient(circle at ${xPct}% ${yPct}%, rgba(139, 38, 63, 0.22), rgba(24, 20, 22, 0.85) 60%)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.background = '';
    });
  });

  // Prevent navigation to # on unconfigured project buttons and show helpful notice
  document.querySelectorAll('.js-project-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') {
        event.preventDefault();
        const linkType = link.getAttribute('data-link-type') || 'Project link';
        const projectName = link.getAttribute('data-project-name') || 'this project';
        showToast(`${linkType} for ${projectName} is a placeholder. Update href in index.html once your project is live.`);
      }
    });
  });

  // Editable social/certificate placeholder links
  document.querySelectorAll('.js-placeholder-link').forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href') || '';
      const isPlaceholder =
        href === '#' ||
        href.includes('your-github-username') ||
        href.includes('your-linkedin-profile');

      if (isPlaceholder) {
        event.preventDefault();
        const platform = link.getAttribute('data-platform') || 'Profile';
        showToast(`${platform} link is currently an editable placeholder. Replace the URL in index.html with your real ${platform} link.`);
      }
    });
  });
}

/* --------------------------------------------------------------------------
   7. Resume Download Functionality
   -------------------------------------------------------------------------- */
function initResumeDownload() {
  const resumeButtons = document.querySelectorAll('.js-download-resume');
  if (!resumeButtons.length) return;

  resumeButtons.forEach((btn) => {
    btn.addEventListener('click', async (event) => {
      const fileUrl = btn.getAttribute('href') || 'assets/resume.pdf';
      const downloadName = btn.getAttribute('download') || 'Sahana_Shree_CN_Resume.pdf';

      // If opened via file:// protocol, let native anchor download attribute handle it
      if (window.location.protocol === 'file:') {
        showToast('Downloading assets/resume.pdf...');
        return;
      }

      event.preventDefault();

      try {
        const response = await fetch(fileUrl, { method: 'HEAD' });
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const tempLink = document.createElement('a');
        tempLink.href = fileUrl;
        tempLink.download = downloadName;
        document.body.appendChild(tempLink);
        tempLink.click();
        tempLink.remove();

        showToast('Resume download started (assets/resume.pdf). Replace assets/resume.pdf with your final CV.');
      } catch (_err) {
        showToast('Could not locate assets/resume.pdf. Make sure resume.pdf is present in the assets folder.');
      }
    });
  });
}

/* --------------------------------------------------------------------------
   8. Contact Form Validation & Email Draft
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fullNameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email-address');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');
  const statusBox = document.getElementById('form-status');
  const submitButton = document.getElementById('submit-btn');
  const recipient = 'sahanashree205@gmail.com';

  const fields = [
    {
      input: fullNameInput,
      errorEl: document.getElementById('full-name-error'),
      validate: (value) => {
        if (!value) return 'Please enter your full name.';
        if (value.length < 2) return 'Full name must be at least 2 characters.';
        return '';
      },
    },
    {
      input: emailInput,
      errorEl: document.getElementById('email-address-error'),
      validate: (value) => {
        if (!value) return 'Please enter your email address.';
        return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)
          ? ''
          : 'Please enter a valid email address (e.g., name@example.com).';
      },
    },
    {
      input: subjectInput,
      errorEl: document.getElementById('subject-error'),
      validate: (value) => {
        if (!value) return 'Please enter a subject.';
        if (value.length < 3) return 'Subject must be at least 3 characters.';
        return '';
      },
    },
    {
      input: messageInput,
      errorEl: document.getElementById('message-error'),
      validate: (value) => {
        if (!value) return 'Please write a short message.';
        if (value.length < 10) return 'Message should be at least 10 characters long.';
        return '';
      },
    },
  ];

  const setStatus = (message, type = 'is-info', linkUrl = '') => {
    statusBox.className = `form-status ${type}`;
    statusBox.replaceChildren(document.createTextNode(message));
    if (linkUrl) {
      statusBox.append(' ');
      const link = document.createElement('a');
      link.href = linkUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'Open Gmail to send the message';
      statusBox.appendChild(link);
    }
  };

  const validateField = (field) => {
    const value = field.input.value.trim();
    const errorMessage = field.validate(value);
    field.errorEl.textContent = errorMessage;
    field.input.classList.toggle('is-invalid', Boolean(errorMessage));
    field.input.classList.toggle('is-valid', !errorMessage && value.length > 0);
    field.input.setAttribute('aria-invalid', String(Boolean(errorMessage)));
    return !errorMessage;
  };

  fields.forEach((field) => {
    field.input.addEventListener('blur', () => validateField(field));
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('is-invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    let allValid = true;
    let firstInvalidInput = null;
    fields.forEach((field) => {
      if (!validateField(field)) {
        allValid = false;
        if (!firstInvalidInput) firstInvalidInput = field.input;
      }
    });

    if (!allValid) {
      setStatus('Please correct the highlighted fields and try again.', 'is-error');
      firstInvalidInput?.focus();
      return;
    }

    const name = fullNameInput.value.trim();
    const senderEmail = emailInput.value.trim();
    const subject = subjectInput.value.trim();
    const message = messageInput.value.trim();

    // Gmail compose fallback is shown if the form service is unavailable.
    const gmailUrl = new URL('https://mail.google.com/mail/');
    gmailUrl.searchParams.set('view', 'cm');
    gmailUrl.searchParams.set('fs', '1');
    gmailUrl.searchParams.set('to', recipient);
    gmailUrl.searchParams.set('su', subject);
    gmailUrl.searchParams.set('body', `From: ${name} (${senderEmail})\n\n${message}`);

    submitButton.disabled = true;
    submitButton.setAttribute('aria-busy', 'true');
    const buttonLabel = submitButton.querySelector('span');
    if (buttonLabel) buttonLabel.textContent = 'Sending...';
    setStatus('Sending your message securely. Please wait.', 'is-info');
    const requestController = new AbortController();
    const requestTimeout = window.setTimeout(() => requestController.abort(), 15000);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: 'POST',
        signal: requestController.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name,
          email: senderEmail,
          _replyto: senderEmail,
          _subject: `Portfolio contact: ${subject}`,
          message,
          _template: 'table',
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || `Email service returned ${response.status}`);
      }

      setStatus(
        'Message submitted successfully! If this is the first submission, check the inbox of the portfolio email and approve FormSubmit activation.',
        'is-success'
      );
      form.reset();
      fields.forEach((field) => {
        field.input.classList.remove('is-valid', 'is-invalid');
        field.input.removeAttribute('aria-invalid');
        field.errorEl.textContent = '';
      });
    } catch (error) {
      console.error('Contact form submission failed:', error);
      setStatus(
        requestController.signal.aborted
          ? 'No confirmation was received within 15 seconds. Your message may not have been delivered; you can send it using Gmail:'
          : 'The automatic email service could not send your message. You can still send it using Gmail:',
        'is-error',
        gmailUrl.toString()
      );
    } finally {
      window.clearTimeout(requestTimeout);
      submitButton.disabled = false;
      submitButton.removeAttribute('aria-busy');
      if (buttonLabel) buttonLabel.textContent = 'Send Message';
    }
  });
}

/* --------------------------------------------------------------------------
   9. Dynamic Footer Copyright Year
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
