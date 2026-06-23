/**
 * SOC Analyst Portfolio – script.js
 * ====================================
 * PURPOSE      : Progressively enhances the static HTML with interactivity.
 *                "Progressive enhancement" means the site works without JS;
 *                JS only adds improvements on top.
 *
 * SECURITY NOTES:
 *   - No eval() — eval executes arbitrary strings as code; a major XSS risk
 *   - No innerHTML from user input — prevents injection of malicious HTML
 *   - No external API calls — no data leaves or enters the page
 *   - 'use strict' — catches common coding mistakes early
 *
 * FEATURES:
 *   1. Typewriter animation for hero headline
 *   2. Mobile hamburger menu toggle
 *   3. Smooth active state on nav links as user scrolls
 *   4. Scroll-triggered fade-in animations on section elements
 *   5. Footer year auto-update
 */

'use strict'; // Activates strict mode — helps catch silent errors

/* ============================================================
   WAIT FOR DOM TO BE READY
   DOMContentLoaded fires when HTML is fully parsed.
   We wrap everything in this listener so we never try to
   access an element before the browser has created it.
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {

  /* ----------------------------------------------------------
     1. TYPEWRITER ANIMATION
     Types the hero headline character by character,
     pauses, deletes it, then types the next phrase.
     Uses textContent (not innerHTML) for security —
     never inserts raw HTML, only plain text.
     ---------------------------------------------------------- */

  // The element where the typewriter text appears
  const typewriterEl = document.getElementById('typewriter');

  // The phrases to cycle through — edit these to change the headline
  const phrases = [
    'Junior SOC Analyst',
    'Threat Detection Focused',
    'Security Monitoring Enthusiast',
    'Active Directory & SIEM Labs',
    'Aspiring SOC Analyst',
  ];

  let phraseIndex  = 0;   // Which phrase we're currently on
  let charIndex    = 0;   // How many characters are currently displayed
  let isDeleting   = false; // Are we in the deleting phase?

  /**
   * tick() — called repeatedly to advance the typewriter state.
   * Each call either adds or removes one character, then
   * schedules the next call after a calculated delay.
   */
  function tick() {
    // Safety check: if the element doesn't exist, stop
    if (!typewriterEl) return;

    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      // TYPING PHASE: reveal one more character
      charIndex++;
      typewriterEl.textContent = currentPhrase.substring(0, charIndex);

      if (charIndex === currentPhrase.length) {
        // Finished typing — pause before starting to delete
        isDeleting = true;
        setTimeout(tick, 2000); // 2 second pause at full phrase
        return;
      }
      // Type next character after a short delay (typing speed)
      setTimeout(tick, 80);

    } else {
      // DELETING PHASE: remove one character
      charIndex--;
      typewriterEl.textContent = currentPhrase.substring(0, charIndex);

      if (charIndex === 0) {
        // Finished deleting — move to next phrase
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length; // Loop back to start
        setTimeout(tick, 400); // Short pause before next phrase begins
        return;
      }
      // Delete next character (faster than typing)
      setTimeout(tick, 40);
    }
  }

  // Start the typewriter
  tick();

  /* ----------------------------------------------------------
     2. MOBILE HAMBURGER MENU
     Clicking the hamburger button toggles the mobile nav menu
     open and closed. We also close it if the user clicks a
     nav link or clicks outside the menu.
     ---------------------------------------------------------- */

  const navToggle = document.getElementById('nav-toggle');
  const navMenu   = document.getElementById('nav-menu');

  if (navToggle && navMenu) {

    navToggle.addEventListener('click', function () {
      // Toggle the 'active' class on both elements
      // CSS handles the actual show/hide animation (transform + opacity)
      const isOpen = navMenu.classList.toggle('active');
      navToggle.classList.toggle('active', isOpen);

      // Update aria-expanded for screen readers
      // aria-expanded tells assistive tech whether the menu is open
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close the mobile menu when a nav link is clicked
    // (so the page scrolls and the menu closes cleanly)
    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });

    // Close the mobile menu if user clicks anywhere outside it
    document.addEventListener('click', function (event) {
      // event.target: the element that was clicked
      // .contains(): checks if the clicked element is inside navMenu or navToggle
      const clickedOutside =
        !navMenu.contains(event.target) &&
        !navToggle.contains(event.target);

      if (clickedOutside && navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ----------------------------------------------------------
     3. ACTIVE NAV LINK ON SCROLL
     As the user scrolls through sections, the corresponding
     nav link gets an 'active' visual state.
     Uses IntersectionObserver — more efficient than listening
     to the scroll event constantly.
     ---------------------------------------------------------- */

  // Get all sections that have an id attribute
  const sections = document.querySelectorAll('section[id]');
  // Get all nav links
  const navLinks = document.querySelectorAll('.nav-link');

  /**
   * IntersectionObserver watches elements and fires a callback
   * when they enter or leave the viewport.
   * threshold: 0.3 means the callback fires when 30% of the
   * section is visible.
   */
  const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        // This section is now visible — find its matching nav link
        const sectionId = entry.target.getAttribute('id');

        navLinks.forEach(function (link) {
          // Remove active from all links
          link.classList.remove('active');

          // Add active only to the link pointing to this section
          if (link.getAttribute('href') === '#' + sectionId) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    threshold: 0.3,
    // rootMargin offsets when the observer considers something "visible"
    // We push the top trigger down to account for the fixed navbar height
    rootMargin: '-80px 0px -40% 0px',
  });

  // Register each section with the observer
  sections.forEach(function (section) {
    sectionObserver.observe(section);
  });

  /* ----------------------------------------------------------
     4. SCROLL-TRIGGERED FADE-IN ANIMATIONS
     Elements with class 'animate-on-scroll' start invisible
     (set in CSS). When they scroll into view, we add the
     'visible' class which triggers the CSS fadeInUp animation.
     ---------------------------------------------------------- */

  // Select all elements that should animate on scroll
  const animatableElements = document.querySelectorAll(
    '.about-card, .skill-card, .project-card, .learning-item, .contact-card'
  );

  // Add the animate-on-scroll class to all of them
  // (we do it in JS so non-JS users see content immediately)
  animatableElements.forEach(function (el, index) {
    el.classList.add('animate-on-scroll');

    // Stagger: elements appear one after another within their group
    // We calculate a delay based on position within its parent container
    const siblings = Array.from(el.parentElement.children);
    const positionInGroup = siblings.indexOf(el);

    // Cap the delay at 4 steps so it doesn't take too long
    const delayStep = Math.min(positionInGroup, 3);
    if (delayStep > 0) {
      el.classList.add('delay-' + delayStep);
    }
  });

  /**
   * Observer for the fade-in animations.
   * Once an element becomes visible, we add 'visible' and
   * stop observing it (no need to watch it anymore).
   */
  const animationObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve: once animated, we don't need to watch it
        animationObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,   // Fire when 10% of the element is visible
    rootMargin: '0px 0px -50px 0px', // Trigger slightly before the element reaches the very bottom of viewport
  });

  animatableElements.forEach(function (el) {
    animationObserver.observe(el);
  });

  /* ----------------------------------------------------------
     5. FOOTER YEAR – AUTOMATIC UPDATE
     Reads the current year from JavaScript's Date object and
     inserts it into the footer. This means the copyright year
     never becomes outdated without manual editing.
     ---------------------------------------------------------- */

  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ----------------------------------------------------------
     6. NAVBAR SCROLL EFFECT
     Adds a slightly more opaque background and shadow to the
     navbar when the user has scrolled down at all — gives the
     appearance that content is scrolling "under" the nav bar.
     ---------------------------------------------------------- */

  const navbar = document.querySelector('.navbar');

  if (navbar) {
    window.addEventListener('scroll', function () {
      // scrollY: how many pixels from the top the page is scrolled
      if (window.scrollY > 20) {
        navbar.style.backgroundColor = 'rgba(13, 17, 23, 0.97)';
        navbar.style.boxShadow = '0 1px 20px rgba(0,0,0,0.4)';
      } else {
        navbar.style.backgroundColor = 'rgba(13, 17, 23, 0.85)';
        navbar.style.boxShadow = 'none';
      }
    }, { passive: true }); // passive: true = performance optimisation for scroll events
  }

}); // End of DOMContentLoaded
