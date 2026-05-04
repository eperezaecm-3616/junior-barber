(function(){

  // ============================
  // SPA Page Navigation
  // ============================
  var pages = document.querySelectorAll('.page');
  var navLinks = document.querySelectorAll('.nav-page-link');
  var currentPage = 'home';

  function navigateTo(pageName) {
    if (pageName === currentPage) return;

    // Fade out current page
    var activePage = document.querySelector('.page.active');
    if (activePage) {
      activePage.style.opacity = '0';
      // Reset hero image for re-animation
      var prevHeroImg = activePage.querySelector('.page-hero-img');
      if (prevHeroImg) prevHeroImg.classList.remove('revealed');
      setTimeout(function() {
        activePage.classList.remove('active');
        activePage.style.opacity = '';
        showPage(pageName);
      }, 300);
    } else {
      showPage(pageName);
    }
  }

  function showPage(pageName) {
    var target = document.getElementById('page-' + pageName);
    if (!target) return;

    currentPage = pageName;
    target.classList.add('active');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Fade in
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        target.style.opacity = '1';
      });
    });

    // Animate page hero image (slide down)
    var pageHero = target.querySelector('.page-hero[data-hero-img]');
    if (pageHero) {
      var heroImg = pageHero.querySelector('.page-hero-img');
      if (heroImg) {
        var imgUrl = pageHero.getAttribute('data-hero-img');
        heroImg.style.backgroundImage = 'url(' + imgUrl + ')';
        // Reset then animate
        heroImg.classList.remove('revealed');
        setTimeout(function() {
          heroImg.classList.add('revealed');
        }, 200);
      }
    }

    // Update active nav state
    navLinks.forEach(function(link) {
      link.classList.toggle('active', link.getAttribute('data-page') === pageName);
    });

    // Update URL hash
    history.pushState(null, '', pageName === 'home' ? '#' : '#' + pageName);

    // Re-run reveal observer for new page content
    initReveals(target);

    // Re-init hero animation if home
    if (pageName === 'home') {
      var hc = target.querySelector('.hero-content');
      if (hc) setTimeout(function() { hc.classList.add('visible'); }, 200);
    }
  }

  // Bind nav clicks
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      var page = this.getAttribute('data-page');
      if (page) navigateTo(page);
    });
  });

  // Logo goes home
  var logo = document.querySelector('.logo[data-page="home"]');
  if (logo) {
    logo.addEventListener('click', function(e) {
      e.preventDefault();
      navigateTo('home');
    });
  }

  // Handle browser back/forward
  window.addEventListener('popstate', function() {
    var hash = location.hash.replace('#', '') || 'home';
    var target = document.getElementById('page-' + hash);
    if (target) {
      pages.forEach(function(p) { p.classList.remove('active'); p.style.opacity = ''; });
      currentPage = hash;
      target.classList.add('active');
      target.style.opacity = '1';
      navLinks.forEach(function(link) {
        link.classList.toggle('active', link.getAttribute('data-page') === hash);
      });
      window.scrollTo({ top: 0 });
    }
  });

  // Load from hash on page load
  var initialHash = location.hash.replace('#', '');
  if (initialHash && document.getElementById('page-' + initialHash)) {
    document.querySelector('.page.active').classList.remove('active');
    navigateTo(initialHash);
  }

  // ============================
  // Hero Image Slider
  // ============================
  var heroSlides = document.querySelectorAll('.hero-slide');
  var currentSlide = 0;
  if (heroSlides.length > 1) {
    setInterval(function() {
      heroSlides[currentSlide].classList.remove('active');
      currentSlide = (currentSlide + 1) % heroSlides.length;
      heroSlides[currentSlide].classList.add('active');
    }, 5000);
  }

  // ============================
  // Preloader
  // ============================
  window.addEventListener('load', function() {
    var p = document.getElementById('preloader');
    if (p) { setTimeout(function() { p.classList.add('hidden'); }, 1200); }
    var hc = document.querySelector('.page--home .hero-content');
    if (hc) { setTimeout(function() { hc.classList.add('visible'); }, 1600); }
  });

  // ============================
  // Custom Cursor
  // ============================
  var cursor = document.getElementById('cursor');
  var follower = document.getElementById('cursorFollower');
  if (cursor && follower) {
    document.addEventListener('mousemove', function(e) {
      cursor.style.left = e.clientX - 4 + 'px';
      cursor.style.top = e.clientY - 4 + 'px';
      follower.style.left = e.clientX - 17 + 'px';
      follower.style.top = e.clientY - 17 + 'px';
    });
    document.querySelectorAll('a,button,.service-card,.gallery-item').forEach(function(el) {
      el.addEventListener('mouseenter', function() {
        follower.style.width = '50px'; follower.style.height = '50px';
        follower.style.left = parseInt(follower.style.left) - 8 + 'px';
        follower.style.top = parseInt(follower.style.top) - 8 + 'px';
      });
      el.addEventListener('mouseleave', function() {
        follower.style.width = '35px'; follower.style.height = '35px';
      });
    });
  }

  // ============================
  // Video Carousel (vertical)
  // ============================
  var videoSlides = document.querySelectorAll('.video-slide');
  var videoDots = document.querySelectorAll('.video-dot');
  var videoUp = document.getElementById('videoArrowUp');
  var videoDown = document.getElementById('videoArrowDown');
  var currentVideo = 0;
  var videoAnimating = false;

  function goToVideo(index, direction) {
    if (videoAnimating || index === currentVideo || videoSlides.length === 0) return;
    videoAnimating = true;

    var prev = videoSlides[currentVideo];
    var next = videoSlides[index];
    var exitClass = direction === 'up' ? 'exit-up' : 'exit-down';

    // Pause previous video
    var prevVid = prev.querySelector('video');
    if (prevVid) prevVid.pause();

    // Set entry position
    next.style.transition = 'none';
    next.style.transform = direction === 'up' ? 'translateY(100%)' : 'translateY(-100%)';
    next.style.opacity = '0';
    next.classList.add('active');

    // Animate
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        next.style.transition = '';
        next.style.transform = 'translateY(0)';
        next.style.opacity = '1';
        prev.classList.add(exitClass);
        prev.classList.remove('active');
      });
    });

    // Play next video
    var nextVid = next.querySelector('video');
    if (nextVid) { nextVid.currentTime = 0; nextVid.play().catch(function(){}); }

    // Update dots
    if (videoDots[currentVideo]) videoDots[currentVideo].classList.remove('active');
    if (videoDots[index]) videoDots[index].classList.add('active');

    currentVideo = index;

    setTimeout(function() {
      prev.classList.remove('exit-up', 'exit-down');
      prev.style.transform = '';
      prev.style.opacity = '';
      videoAnimating = false;
    }, 700);
  }

  if (videoUp) videoUp.addEventListener('click', function() {
    var prev = (currentVideo - 1 + videoSlides.length) % videoSlides.length;
    goToVideo(prev, 'up');
  });
  if (videoDown) videoDown.addEventListener('click', function() {
    var next = (currentVideo + 1) % videoSlides.length;
    goToVideo(next, 'down');
  });
  videoDots.forEach(function(dot, i) {
    dot.addEventListener('click', function() {
      goToVideo(i, i > currentVideo ? 'down' : 'up');
    });
  });

  // ============================
  // Logo Animation (every 15s)
  // ============================
  var logoEl = document.querySelector('.header .logo');
  if (logoEl) {
    setInterval(function() {
      logoEl.classList.add('animate');
      setTimeout(function() {
        logoEl.classList.remove('animate');
      }, 1000);
    }, 15000);
  }

  // ============================
  // Header scroll
  // ============================
  var header = document.getElementById('header');
  window.addEventListener('scroll', function() {
    if (header) { header.classList.toggle('scrolled', window.scrollY > 80); }
  });

  // ============================
  // Mobile menu
  // ============================
  var trigger = document.getElementById('menuTrigger');
  var menu = document.getElementById('fullscreenMenu');
  if (trigger && menu) {
    trigger.addEventListener('click', function() {
      trigger.classList.toggle('active');
      menu.classList.toggle('active');
      document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });
    menu.querySelectorAll('.nav-page-link').forEach(function(a) {
      a.addEventListener('click', function() {
        trigger.classList.remove('active');
        menu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
    // Close menu on external link click too
    menu.querySelectorAll('a:not(.nav-page-link)').forEach(function(a) {
      a.addEventListener('click', function() {
        trigger.classList.remove('active');
        menu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================
  // Testimonials
  // ============================
  var testimonials = document.querySelectorAll('.testimonial');
  var dotsContainer = document.getElementById('testimonialDots');
  var currentT = 0;
  if (testimonials.length > 0 && dotsContainer) {
    testimonials.forEach(function(_, i) {
      var d = document.createElement('span');
      d.className = 't-dot' + (i === 0 ? ' active' : '');
      d.addEventListener('click', function() { goToT(i); });
      dotsContainer.appendChild(d);
    });
    setInterval(function() { goToT((currentT + 1) % testimonials.length); }, 5000);
  }
  function goToT(i) {
    testimonials[currentT].classList.remove('active');
    var dots = dotsContainer ? dotsContainer.querySelectorAll('.t-dot') : [];
    if (dots[currentT]) dots[currentT].classList.remove('active');
    currentT = i;
    testimonials[currentT].classList.add('active');
    if (dots[currentT]) dots[currentT].classList.add('active');
  }

  // ============================
  // Scroll Reveal
  // ============================
  var revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

  function initReveals(container) {
    var root = container || document;
    root.querySelectorAll('.gallery-item,.gallery-card,.about-grid,.services-list,.exp-grid,.contact-grid,.hours-grid,.section-header,.service-row,.hours-booking-notice,.hours-policy,.home-cta-inner,.product-card,.products-note,.gallery-tabs').forEach(function(el) {
      if (!el.classList.contains('reveal')) {
        el.classList.add('reveal');
      }
      // Re-observe (reset if needed)
      el.classList.remove('visible');
      revealObserver.observe(el);
    });
  }

  // Initial reveals for home page
  initReveals(document.getElementById('page-home'));

  // ============================
  // Benefit Preview Lightbox
  // ============================
  var benefitPreview = document.getElementById('benefitPreview');
  var benefitImg = document.getElementById('benefitPreviewImg');
  var benefitLabel = document.getElementById('benefitPreviewLabel');
  var benefitClose = document.getElementById('benefitPreviewClose');

  document.addEventListener('click', function(e) {
    var item = e.target.closest('.include-item[data-img]');
    if (!item || !benefitPreview) return;
    e.stopPropagation();
    var imgUrl = item.getAttribute('data-img');
    var label = item.querySelector('span:last-child');
    benefitImg.src = imgUrl;
    benefitImg.alt = label ? label.textContent : '';
    benefitLabel.textContent = label ? label.textContent : '';
    benefitPreview.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  function closeBenefitPreview() {
    if (benefitPreview) {
      benefitPreview.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (benefitClose) benefitClose.addEventListener('click', closeBenefitPreview);
  if (benefitPreview) benefitPreview.addEventListener('click', function(e) {
    if (e.target === benefitPreview) closeBenefitPreview();
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && benefitPreview && benefitPreview.classList.contains('active')) closeBenefitPreview();
  });

  // ============================
  // Service Toggle (What's Included)
  // ============================
  document.addEventListener('click', function(e) {
    var row = e.target.closest('.service-row');
    if (!row) return;
    // Don't toggle if clicking the book arrow link or a benefit item
    if (e.target.closest('.service-book')) return;
    if (e.target.closest('.include-item')) return;
    row.classList.toggle('expanded');
  });

  // ============================
  // Gallery Filter Tabs
  // ============================
  document.addEventListener('click', function(e) {
    var tab = e.target.closest('.gallery-tab');
    if (!tab) return;
    var filter = tab.getAttribute('data-filter');
    var container = tab.closest('.container') || tab.parentElement.parentElement;
    
    // Update active tab
    container.querySelectorAll('.gallery-tab').forEach(function(t) { t.classList.remove('active'); });
    tab.classList.add('active');

    // Filter cards
    container.querySelectorAll('.gallery-card').forEach(function(card) {
      var cats = card.getAttribute('data-category') || '';
      if (filter === 'all' || cats.indexOf(filter) !== -1) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });

  // ============================
  // Contact form
  // ============================
  var form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you! Your message has been sent. We\'ll get back to you soon.');
      form.reset();
    });
  }

})();