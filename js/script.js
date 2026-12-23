/* ==========================================================================
   Shared JavaScript & jQuery Functionality
   - Vanilla JS: Mobile Navigation Toggle, Print Resume, Contact Form Validation
   - jQuery: Smooth Scrolling, Scroll Header & Back-to-Top, Fade/Slide Animations,
             Interactive Project Filters & Expandable Details
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Vanilla JS: Mobile Navigation Toggle
     ------------------------------------------------------------------------ */
  function initMobileNav() {
    var toggleBtn = document.getElementById('nav-toggle');
    var navMenu = document.getElementById('site-nav');

    if (!toggleBtn || !navMenu) return;

    toggleBtn.addEventListener('click', function () {
      var isOpen = navMenu.classList.toggle('open');
      toggleBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close menu when a navigation link is clicked on mobile
    var navLinks = navMenu.querySelectorAll('a');
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener('click', function () {
        if (navMenu.classList.contains('open')) {
          navMenu.classList.remove('open');
          toggleBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Vanilla JS: Print Resume Functionality
     ------------------------------------------------------------------------ */
  function initPrintButton() {
    var printBtn = document.getElementById('print-resume-btn');
    if (!printBtn) return;

    printBtn.addEventListener('click', function () {
      window.print();
    });
  }

  /* ------------------------------------------------------------------------
     3. Vanilla JS: Contact Form Validation
     ------------------------------------------------------------------------ */
  function setFieldError(field, errorEl, message) {
    if (message) {
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
      if (errorEl) errorEl.textContent = message;
      return false;
    } else {
      field.classList.remove('is-invalid');
      field.removeAttribute('aria-invalid');
      if (errorEl) errorEl.textContent = '';
      return true;
    }
  }

  function validateField(field) {
    var id = field.id;
    var value = field.value.trim();
    var errorEl = document.getElementById(id + '-error');

    if (id === 'name') {
      if (!value) {
        return setFieldError(field, errorEl, 'Please enter your full name.');
      }
      if (value.length < 2) {
        return setFieldError(field, errorEl, 'Name must be at least 2 characters.');
      }
      return setFieldError(field, errorEl, '');
    }

    if (id === 'email') {
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
      if (!value) {
        return setFieldError(field, errorEl, 'Please enter your email address.');
      }
      if (!emailPattern.test(value)) {
        return setFieldError(field, errorEl, 'Please enter a valid email address (e.g., name@example.com).');
      }
      return setFieldError(field, errorEl, '');
    }

    if (id === 'subject') {
      if (!value) {
        return setFieldError(field, errorEl, 'Please enter a subject.');
      }
      if (value.length < 3) {
        return setFieldError(field, errorEl, 'Subject must be at least 3 characters.');
      }
      return setFieldError(field, errorEl, '');
    }

    if (id === 'message') {
      if (!value) {
        return setFieldError(field, errorEl, 'Please enter your message.');
      }
      if (value.length < 10) {
        return setFieldError(field, errorEl, 'Message must be at least 10 characters.');
      }
      return setFieldError(field, errorEl, '');
    }

    return true;
  }

  function initContactFormValidation() {
    var form = document.getElementById('contact-form');
    if (!form) return;

    var statusBox = document.getElementById('form-status');
    var fields = [
      document.getElementById('name'),
      document.getElementById('email'),
      document.getElementById('subject'),
      document.getElementById('message')
    ];

    // Real-time validation feedback on blur & input
    fields.forEach(function (field) {
      if (!field) return;
      field.addEventListener('blur', function () {
        validateField(field);
      });
      field.addEventListener('input', function () {
        if (field.classList.contains('is-invalid')) {
          validateField(field);
        }
      });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var allValid = true;
      var firstInvalid = null;

      fields.forEach(function (field) {
        if (!field) return;
        var valid = validateField(field);
        if (!valid) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!statusBox) return;

      statusBox.classList.remove('success', 'error');

      if (!allValid) {
        statusBox.textContent = 'Please fix the highlighted fields below before submitting.';
        statusBox.classList.add('error');
        statusBox.style.display = 'block';
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Client-side validation succeeded; no backend exists to actually send email
      var senderName = document.getElementById('name').value.trim();
      statusBox.textContent =
        'Thank you, ' +
        senderName +
        '! Your message passed client-side validation. (Note: This is a static portfolio site with no backend server, so no email was transmitted.)';
      statusBox.classList.add('success');

      if (window.jQuery) {
        window.jQuery(statusBox).hide().fadeIn(300);
      } else {
        statusBox.style.display = 'block';
      }

      form.reset();
      fields.forEach(function (field) {
        if (field) field.classList.remove('is-invalid');
      });
    });
  }

  // Initialize Vanilla JS features on DOM ready
  document.addEventListener('DOMContentLoaded', function () {
    initMobileNav();
    initPrintButton();
    initContactFormValidation();
  });
})();

/* --------------------------------------------------------------------------
   4. jQuery: Animations, Smooth Scrolling & Interactive UI Elements
   -------------------------------------------------------------------------- */
if (typeof window.jQuery !== 'undefined') {
  jQuery(function ($) {
    'use strict';

    // A. Highlight active navigation link based on current page filename
    var currentPage = window.location.pathname.split('/').pop() || 'index.html';
    $('#site-nav a').each(function () {
      var linkHref = $(this).attr('href');
      if (linkHref === currentPage) {
        $(this).addClass('active').attr('aria-current', 'page');
      } else {
        $(this).removeClass('active').removeAttr('aria-current');
      }
    });

    // B. Subtle fade-in entrance for main content cards
    $('.fade-in-section').hide().fadeIn(450);

    // C. Header shadow & Back-to-Top button visibility on scroll
    var $header = $('.site-header');
    var $backToTop = $('#back-to-top');

    $(window).on('scroll', function () {
      var scrollTop = $(this).scrollTop();
      if (scrollTop > 16) {
        $header.addClass('scrolled');
      } else {
        $header.removeClass('scrolled');
      }

      if (scrollTop > 260) {
        $backToTop.fadeIn(200);
      } else {
        $backToTop.fadeOut(200);
      }
    });

    // D. Smooth scrolling for Back-to-Top button & same-page anchor links
    $backToTop.on('click', function () {
      $('html, body').animate({ scrollTop: 0 }, 450);
    });

    $('a[href^="#"]').on('click', function (e) {
      var targetId = $(this).attr('href');
      if (targetId.length > 1 && $(targetId).length) {
        e.preventDefault();
        var offsetTop = $(targetId).offset().top - 84;
        $('html, body').animate({ scrollTop: offsetTop }, 450);
      }
    });

    // E. Resume Page: Slide-toggle project details
    $('.project-toggle-btn').on('click', function () {
      var $btn = $(this);
      var $details = $btn.closest('.project-card').find('.project-details');
      $details.slideToggle(250, function () {
        var isVisible = $details.is(':visible');
        $btn.text(isVisible ? 'Hide Details' : 'Show Details');
        $btn.attr('aria-expanded', isVisible ? 'true' : 'false');
      });
    });

    // F. Resume Page: Interactive project category filter
    $('.filter-btn').on('click', function () {
      var category = $(this).data('filter');
      $('.filter-btn').removeClass('active');
      $(this).addClass('active');

      $('.project-card').each(function () {
        var $card = $(this);
        if (category === 'all' || $card.data('category') === category) {
          $card.stop(true, true).slideDown(220);
        } else {
          $card.stop(true, true).slideUp(220);
        }
      });
    });
  });
}
