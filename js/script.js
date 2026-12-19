$(function () {
  "use strict";

  /* ========================================================
     FOOTER YEAR
     ======================================================== */

  $("#year").text(new Date().getFullYear());


  /* ========================================================
     MOBILE NAVIGATION
     ======================================================== */

  const $navToggle = $("#nav-toggle");
  const $mainNav = $("#main-nav");

  function closeMobileNav() {
    $mainNav.removeClass("is-open");
    $navToggle.removeClass("is-active");
    $navToggle.attr("aria-expanded", "false");
  }

  $navToggle.on("click", function () {
    const isOpen = !$mainNav.hasClass("is-open");

    $mainNav.toggleClass("is-open", isOpen);
    $navToggle.toggleClass("is-active", isOpen);

    $navToggle.attr("aria-expanded", isOpen);
  });


  // Close mobile navigation after clicking a link
  $mainNav.on("click", "a", function () {
    closeMobileNav();
  });


  // Close mobile navigation when pressing Escape
  $(document).on("keydown", function (event) {
    if (event.key === "Escape") {
      closeMobileNav();
    }
  });


  // Close mobile navigation when resizing to desktop
  $(window).on("resize", function () {
    if ($(window).width() > 760) {
      closeMobileNav();
    }
  });


  /* ========================================================
     ACTIVE NAVIGATION ON SCROLL
     ======================================================== */

  const $sections = $("main section[id]");
  const $navLinks = $("[data-nav]");

  function setActiveNav() {

    const scrollPos = $(window).scrollTop() + 180;

    let currentId = null;

    $sections.each(function () {

      const $section = $(this);
      const sectionTop = $section.offset().top;

      if (scrollPos >= sectionTop) {
        currentId = $section.attr("id");
      }

    });

    $navLinks.removeClass("active");

    if (currentId) {

      $navLinks
        .filter(`[href="#${currentId}"]`)
        .addClass("active");

    }
  }

  $(window).on("scroll", setActiveNav);

  setActiveNav();


  /* ========================================================
     SCROLL REVEAL
     ======================================================== */

  function revealOnScroll() {

    const viewportBottom =
      $(window).scrollTop() +
      $(window).height() -
      70;

    $(".reveal:not(.is-visible)").each(function () {

      const $element = $(this);

      if ($element.offset().top < viewportBottom) {
        $element.addClass("is-visible");
      }

    });
  }

  $(window).on("scroll resize", revealOnScroll);

  revealOnScroll();


  /* ========================================================
     HEADER SCROLL STATE
     ======================================================== */

  const $header = $(".site-header");

  function updateHeader() {

    const scrollTop = $(window).scrollTop();

    $header.toggleClass(
      "scrolled",
      scrollTop > 12
    );
  }

  $(window).on("scroll", updateHeader);

  updateHeader();


  /* ========================================================
     SMOOTH SCROLL
     ======================================================== */

  $("a[href^='#']").on("click", function (event) {

    const targetId = $(this).attr("href");

    if (
      !targetId ||
      targetId === "#" ||
      !$(targetId).length
    ) {
      return;
    }

    event.preventDefault();

    const headerHeight = $(".site-header").outerHeight() || 0;

    const targetTop =
      $(targetId).offset().top -
      headerHeight +
      1;

    $("html, body").animate(
      {
        scrollTop: targetTop
      },
      550
    );

  });


  /* ========================================================
     PROJECT IMAGE SLIDER
     ======================================================== */

  $(".project-slider").each(function () {

    const $slider = $(this);
    const $slides = $slider.find(".project-slide");
    const $dots = $slider.find(".slider-dot");

    let currentIndex = 0;
    let slideInterval;


    function showSlide(index) {

      // Loop to first image
      if (index >= $slides.length) {
        index = 0;
      }

      // Loop to last image
      if (index < 0) {
        index = $slides.length - 1;
      }

      $slides.removeClass("active");
      $dots.removeClass("active");

      $slides.eq(index).addClass("active");
      $dots.eq(index).addClass("active");

      currentIndex = index;
    }


    // Next button
    $slider.find(".slider-next").on("click", function () {

      showSlide(currentIndex + 1);

      restartSlider();

    });


    // Previous button
    $slider.find(".slider-prev").on("click", function () {

      showSlide(currentIndex - 1);

      restartSlider();

    });


    // Dots
    $dots.on("click", function () {

      showSlide($(this).index());

      restartSlider();

    });


    // Automatic slideshow
    function startSlider() {

      slideInterval = setInterval(function () {

        showSlide(currentIndex + 1);

      }, 5000);

    }


    // Restart timer after manual navigation
    function restartSlider() {

      clearInterval(slideInterval);

      startSlider();

    }


    // Initialize first image
    showSlide(0);

    // Start automatic slideshow
    startSlider();

  });

  /* ========================================================
     INITIALIZE
     ======================================================== */

  $(window).trigger("scroll");

  /* =====================================
   BASICPOS MOBILE IMAGE SLIDER
   ===================================== */

document.querySelectorAll(".basicpos-slider").forEach(slider => {

  const slides = slider.querySelectorAll(".basicpos-slide");
  const dots = slider.querySelectorAll(".basicpos-dot");

  const prev = slider.querySelector(".basicpos-prev");
  const next = slider.querySelector(".basicpos-next");

  // Stop if there are no slides
  if (slides.length === 0) {
    return;
  }

  let currentIndex = 0;

  function showSlide(index) {

    // Loop navigation
    currentIndex = (index + slides.length) % slides.length;

    // Update slides
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentIndex);
    });

    // Update navigation dots
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });

  }

  // Next button
  if (next) {
    next.addEventListener("click", () => {
      showSlide(currentIndex + 1);
    });
  }

  // Previous button
  if (prev) {
    prev.addEventListener("click", () => {
      showSlide(currentIndex - 1);
    });
  }

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
    });
  });

  // Initialize slider
  showSlide(0);

});

});