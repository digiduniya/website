/**
 * DigiDuniya Digital Services - Production JavaScript
 * Handles Navigation, Accordions, Form Validation & Accessibility
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- 1. Sticky Header & Scroll States ---
  const siteHeader = document.querySelector('.site-header');
  
  const handleScroll = () => {
    if (window.scrollY > 20) {
      siteHeader.classList.add('scrolled');
    } else {
      siteHeader.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  // --- 2. Mobile Drawer Navigation ---
  const navToggle = document.querySelector('.nav-toggle');
  const navDrawer = document.querySelector('.mobile-nav-drawer');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const openMobileNav = () => {
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    navDrawer.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileNav = () => {
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    navDrawer.classList.remove('active');
    document.body.style.overflow = '';
  };

  if (navToggle && navDrawer) {
    navToggle.addEventListener('click', () => {
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      if (isExpanded) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });

    // Close when clicking outside content (on backdrop)
    navDrawer.addEventListener('click', (e) => {
      if (e.target === navDrawer) {
        closeMobileNav();
      }
    });

    // Close when clicking a nav link
    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navDrawer.classList.contains('active')) {
        closeMobileNav();
        navToggle.focus();
      }
    });
  }

  // --- 3. Accessible FAQ Accordion ---
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector('.faq-question-btn');
    const answerPanel = item.querySelector('.faq-answer');

    if (questionBtn && answerPanel) {
      questionBtn.addEventListener('click', () => {
        const isExpanded = questionBtn.getAttribute('aria-expanded') === 'true';

        // Optional: Close all other open accordion items for clean accordion UX
        faqItems.forEach((otherItem) => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
            const otherBtn = otherItem.querySelector('.faq-question-btn');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          }
        });

        // Toggle current item
        if (isExpanded) {
          item.classList.remove('active');
          questionBtn.setAttribute('aria-expanded', 'false');
        } else {
          item.classList.add('active');
          questionBtn.setAttribute('aria-expanded', 'true');
        }
      });
    }
  });

  // --- 4. Contact & Consultation Lead Form Validation ---
  const contactForm = document.getElementById('lead-consultation-form');
  const formStatusBanner = document.getElementById('form-status-banner');

  if (contactForm) {
    const validateEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    };

    const validatePhone = (phone) => {
      // Allow international phone numbers with optional + and minimum 7 digits
      const cleaned = phone.replace(/[\s\-\(\)]/g, '');
      return cleaned.length >= 7;
    };

    const setFieldError = (inputEl, message) => {
      const formGroup = inputEl.closest('.form-group');
      if (formGroup) {
        formGroup.classList.add('has-error');
        inputEl.classList.add('is-invalid');
        inputEl.setAttribute('aria-invalid', 'true');
        const errorEl = formGroup.querySelector('.error-message');
        if (errorEl) {
          errorEl.textContent = message;
        }
      }
    };

    const clearFieldError = (inputEl) => {
      const formGroup = inputEl.closest('.form-group');
      if (formGroup) {
        formGroup.classList.remove('has-error');
        inputEl.classList.remove('is-invalid');
        inputEl.removeAttribute('aria-invalid');
      }
    };

    // Live validation on blur & input
    const inputs = contactForm.querySelectorAll('input, select, textarea');
    inputs.forEach((input) => {
      input.addEventListener('input', () => clearFieldError(input));
      input.addEventListener('blur', () => {
        if (input.hasAttribute('required') && !input.value.trim()) {
          setFieldError(input, 'This field is required.');
        }
      });
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let hasError = false;

      // Inputs
      const fullName = contactForm.querySelector('#fullName');
      const businessName = contactForm.querySelector('#businessName');
      const email = contactForm.querySelector('#email');
      const phone = contactForm.querySelector('#phone');
      const country = contactForm.querySelector('#country');
      const service = contactForm.querySelector('#service');
      const message = contactForm.querySelector('#message');
      const submitBtn = contactForm.querySelector('#submit-btn');

      // Validate Full Name
      if (!fullName.value.trim()) {
        setFieldError(fullName, 'Please enter your full name.');
        hasError = true;
      } else {
        clearFieldError(fullName);
      }

      // Validate Business Name
      if (!businessName.value.trim()) {
        setFieldError(businessName, 'Please enter your business or company name.');
        hasError = true;
      } else {
        clearFieldError(businessName);
      }

      // Validate Email
      if (!email.value.trim()) {
        setFieldError(email, 'Please enter your email address.');
        hasError = true;
      } else if (!validateEmail(email.value.trim())) {
        setFieldError(email, 'Please enter a valid email address.');
        hasError = true;
      } else {
        clearFieldError(email);
      }

      // Validate Phone / WhatsApp
      if (!phone.value.trim()) {
        setFieldError(phone, 'Please enter your phone or WhatsApp number.');
        hasError = true;
      } else if (!validatePhone(phone.value.trim())) {
        setFieldError(phone, 'Please enter a valid phone number with country code.');
        hasError = true;
      } else {
        clearFieldError(phone);
      }

      // Validate Country
      if (!country.value.trim()) {
        setFieldError(country, 'Please select your country or region.');
        hasError = true;
      } else {
        clearFieldError(country);
      }

      // Validate Service
      if (!service.value.trim()) {
        setFieldError(service, 'Please select the service you are interested in.');
        hasError = true;
      } else {
        clearFieldError(service);
      }

      // Validate Message
      if (!message.value.trim()) {
        setFieldError(message, 'Please provide a brief description of your goals or requirements.');
        hasError = true;
      } else {
        clearFieldError(message);
      }

      if (hasError) {
        // Focus first error element
        const firstInvalid = contactForm.querySelector('.is-invalid');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Submission simulation
      submitBtn.classList.add('btn-submitting');
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.classList.remove('btn-submitting');
        submitBtn.disabled = false;

        // Show Success Banner
        formStatusBanner.className = 'form-status-banner success';
        formStatusBanner.setAttribute('role', 'alert');
        formStatusBanner.innerHTML = `
          <strong>Thank you, ${fullName.value.trim()}!</strong><br>
          Your consultation request for <strong>${businessName.value.trim()}</strong> has been received. Our digital strategy team will review your requirements and get in touch within 24 business hours.
        `;

        contactForm.reset();
        formStatusBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 1200);
    });
  }
});
