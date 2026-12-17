(function ($) {
  "use strict";

  var $window = $(window);
  var $body = $("body");

  // Web3Forms — paste free access key from https://web3forms.com (registered to info@grainguys.co.uk)
  var WEB3FORMS_ACCESS_KEY = "822a6311-8560-4b44-b90f-056e1ab2efd1";
  var WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
  // Shared with booking.js (appointment request wizard)
  window.__GG_WEB3FORMS_ACCESS_KEY__ = WEB3FORMS_ACCESS_KEY;
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Preloader Effect — backup; early vanilla dismiss runs in each HTML page */
  function hidePreloader() {
    var $preloader = $(".preloader");
    if (!$preloader.length || $preloader.data("hidden") || $preloader.hasClass("preloader--done")) {
      return;
    }
    $preloader.attr("data-hidden", "true").data("hidden", true);
    $preloader.addClass("preloader--done").fadeOut(400, function () {
      $preloader.remove();
    });
  }
  $window.on("load", hidePreloader);
  setTimeout(hidePreloader, prefersReducedMotion ? 0 : 1200);

  /* Slick Menu JS */
  $("#menu").slicknav({
    label: "",
    prependTo: ".responsive-menu",
  });
  $(".slicknav_menutxt").attr("aria-hidden", "true");
  var $slickBtn = $(".slicknav_btn");
  $slickBtn.attr({
    "aria-label": "Open menu",
    "aria-expanded": "false",
    "aria-controls": "menu",
  });
  $slickBtn.on("click", function () {
    var isOpen = $(this).hasClass("slicknav_open");
    $(this).attr({
      "aria-expanded": isOpen ? "true" : "false",
      "aria-label": isOpen ? "Close menu" : "Open menu",
    });
  });

  if ($("a[href='#top']").length) {
    $(document).on("click", "a[href='#top']", function () {
      $("html, body").animate({ scrollTop: 0 }, "slow");
      return false;
    });
  }

  /* Hero Slider Layout JS */
  if (typeof Swiper !== "undefined" && $(".hero-slider-layout .swiper").length) {
    new Swiper(".hero-slider-layout .swiper", {
      effect: "fade",
      slidesPerView: 1,
      speed: prefersReducedMotion ? 0 : 1000,
      spaceBetween: 0,
      loop: true,
      autoplay: prefersReducedMotion
        ? false
        : {
            delay: 4000,
          },
      pagination: {
        el: ".hero-pagination",
        clickable: true,
      },
    });
  }

  /* testimonial Slider JS */
  var testimonial_slider;

  function initTestimonialClampOnElement($content) {
    var $p = $content.find("p").first();
    if (!$p.length || $content.hasClass("is-expanded")) {
      return;
    }

    $content.removeClass("is-clamped is-expandable");
    $content.removeAttr("role tabindex aria-expanded title");

    $content.addClass("is-clamped");
    if ($p[0].scrollHeight > $p[0].clientHeight + 2) {
      $content.addClass("is-expandable");
      $content.attr({
        role: "button",
        tabindex: "0",
        "aria-expanded": "false",
        title: "Click to read full review",
      });
    } else {
      $content.removeClass("is-clamped");
    }
  }

  function initTestimonialClamp() {
    $(".testimonial-content").each(function () {
      initTestimonialClampOnElement($(this));
    });

    if (testimonial_slider) {
      if (testimonial_slider.updateAutoHeight) {
        testimonial_slider.updateAutoHeight();
      } else if (testimonial_slider.update) {
        testimonial_slider.update();
      }
    }
  }

  function collapseExpandedTestimonials($scope) {
    ($scope || $(".our-testimonials, .page-testimonials"))
      .find(".testimonial-content.is-expanded")
      .each(function () {
        var $content = $(this);
        $content.removeClass("is-expanded").attr("aria-expanded", "false");
        initTestimonialClampOnElement($content);
      });
  }

  if (typeof Swiper !== "undefined" && $(".testimonial-slider").length) {
    testimonial_slider = new Swiper(".testimonial-slider .swiper", {
      slidesPerView: 1,
      speed: prefersReducedMotion ? 0 : 1000,
      spaceBetween: 30,
      loop: true,
      autoHeight: true,
      autoplay: prefersReducedMotion
        ? false
        : {
            delay: 5000,
          },
      pagination: {
        el: ".testimonial-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".testimonial-btn-next",
        prevEl: ".testimonial-btn-prev",
      },
      breakpoints: {
        768: {
          slidesPerView: 2,
        },
        991: {
          slidesPerView: 2,
        },
      },
    });

    testimonial_slider.on("slideChangeTransitionStart", function () {
      collapseExpandedTestimonials($(".our-testimonials"));
    });

    testimonial_slider.on("slideChangeTransitionEnd", function () {
      initTestimonialClamp();
    });
  }

  $(document).on("click", ".testimonial-content.is-expandable", function (e) {
    e.preventDefault();
    var $content = $(this);
    var $scope = $content.closest(".our-testimonials, .page-testimonials");

    if ($content.hasClass("is-expanded")) {
      $content.removeClass("is-expanded").attr("aria-expanded", "false");
      initTestimonialClampOnElement($content);
      if (testimonial_slider) {
        if (testimonial_slider.updateAutoHeight) {
          testimonial_slider.updateAutoHeight();
        } else if (testimonial_slider.update) {
          testimonial_slider.update();
        }
      }
      return;
    }

    $scope.find(".testimonial-content.is-expanded").each(function () {
      var $other = $(this);
      $other.removeClass("is-expanded").attr("aria-expanded", "false");
      initTestimonialClampOnElement($other);
    });

    $content.addClass("is-expanded").removeClass("is-clamped");
    $content.attr("aria-expanded", "true");

    if (testimonial_slider) {
      if (testimonial_slider.updateAutoHeight) {
        testimonial_slider.updateAutoHeight();
      } else if (testimonial_slider.update) {
        testimonial_slider.update();
      }
    }
  });

  $(document).on("keydown", ".testimonial-content.is-expandable", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      $(this).trigger("click");
    }
  });

  $(window).on("load", function () {
    initTestimonialClamp();
  });

  var testimonialResizeTimer;
  $(window).on("resize", function () {
    clearTimeout(testimonialResizeTimer);
    testimonialResizeTimer = setTimeout(initTestimonialClamp, 200);
  });

  /* Skill Bar */
  if ($(".skills-progress-bar").length) {
    $(".skills-progress-bar").waypoint(
      function () {
        $(".skillbar").each(function () {
          $(this)
            .find(".count-bar")
            .animate(
              {
                width: $(this).attr("data-percent"),
              },
              2000
            );
        });
      },
      {
        offset: "70%",
      }
    );
  }

  /* Init Counter */
  if ($(".counter").length && typeof $.fn.counterUp !== "undefined") {
    $(".counter").counterUp({ delay: 6, time: 3000 });
  }

  function forceShowMotionContent() {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.style.visibility = "visible";
      el.style.opacity = "1";
    });
    document
      .querySelectorAll(
        ".text-anime-style-1, .text-anime-style-2, .text-anime-style-3, .wow"
      )
      .forEach(function (el) {
        el.style.visibility = "visible";
        el.style.opacity = "1";
        el.querySelectorAll("div, span").forEach(function (child) {
          child.style.visibility = "visible";
          child.style.opacity = "1";
          child.style.transform = "none";
        });
      });
  }

  function refreshScrollTriggers() {
    if (typeof ScrollTrigger !== "undefined" && ScrollTrigger.refresh) {
      try {
        ScrollTrigger.refresh();
      } catch (e) {
        /* ignore */
      }
    }
  }

  function initHeavyMotion() {
    if (prefersReducedMotion) {
      forceShowMotionContent();
      return;
    }
    if (typeof gsap === "undefined") {
      forceShowMotionContent();
      return;
    }
    /* Image Reveal Animation */
    if ($(".reveal").length && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
      let revealContainers = document.querySelectorAll(".reveal");
      revealContainers.forEach((container) => {
        let image = container.querySelector("img");
        if (!image) return;
        let tl = gsap.timeline({
          scrollTrigger: {
            trigger: container,
            toggleActions: "play none none none",
          },
        });
        tl.set(container, { autoAlpha: 1 });

        tl.from(container, {
          duration: 1,
          xPercent: 100,
          ease: "power2.out",
        });

        tl.from(image, {
          duration: 1,
          xPercent: -100,
          scale: 1,
          delay: -1,
          ease: "power2.out",
        });
      });
    } else {
      document.querySelectorAll(".reveal").forEach(function (el) {
        el.style.visibility = "visible";
      });
    }

    /* Text Effect Animation */
    if ($(".text-anime-style-1").length && typeof SplitText !== "undefined" && typeof gsap !== "undefined") {
      let staggerAmount = 0.05,
        translateXValue = 20,
        delayValue = 0.5,
        animatedTextElements = document.querySelectorAll(".text-anime-style-1");

      animatedTextElements.forEach((element) => {
        let animationSplitText = new SplitText(element, { type: "words" });
        gsap.from(animationSplitText.words, {
          duration: 1,
          delay: delayValue,
          x: translateXValue,
          autoAlpha: 0,
          stagger: staggerAmount,
          scrollTrigger: { trigger: element, start: "top 85%" },
        });
      });
    }

    if ($(".text-anime-style-2").length && typeof SplitText !== "undefined" && typeof gsap !== "undefined") {
      let staggerAmount = 0.03,
        translateXValue = 20,
        delayValue = 0.1,
        easeType = "power2.out",
        animatedTextElements = document.querySelectorAll(".text-anime-style-2");

      animatedTextElements.forEach((element) => {
        let animationSplitText = new SplitText(element, { type: "words" });
        gsap.from(animationSplitText.words, {
          duration: 1,
          delay: delayValue,
          x: translateXValue,
          autoAlpha: 0,
          stagger: staggerAmount,
          ease: easeType,
          scrollTrigger: { trigger: element, start: "top 85%" },
        });
      });
    }

    if ($(".text-anime-style-3").length && typeof SplitText !== "undefined" && typeof gsap !== "undefined") {
      let animatedTextElements = document.querySelectorAll(".text-anime-style-3");

      animatedTextElements.forEach((element) => {
        if (element.animation) {
          element.animation.progress(1).kill();
          element.split.revert();
        }

        element.split = new SplitText(element, {
          type: "lines,words",
          linesClass: "split-line",
        });
        gsap.set(element, { perspective: 400 });

        gsap.set(element.split.words, {
          opacity: 0,
          x: "50",
        });

        element.animation = gsap.to(element.split.words, {
          scrollTrigger: { trigger: element, start: "top 90%" },
          x: "0",
          y: "0",
          rotateX: "0",
          opacity: 1,
          duration: 1,
          ease: "Back.easeOut",
          stagger: 0.02,
        });
      });
    }

    /* Parallaxie js */
    var $parallaxie = $(".parallaxie");
    if ($parallaxie.length && $window.width() > 991 && typeof $.fn.parallaxie === "function") {
      if ($window.width() > 768) {
        $parallaxie.parallaxie({
          speed: 0.55,
          offset: 0,
        });
      }
    }
  }

  if ("requestIdleCallback" in window) {
    requestIdleCallback(initHeavyMotion, { timeout: 1200 });
  } else {
    $window.on("load", initHeavyMotion);
  }
  $window.on("load", function () {
    refreshScrollTriggers();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      refreshScrollTriggers();
    });
  }
  // Hard-reload / hung-asset safety net: never leave hero/content invisible
  setTimeout(forceShowMotionContent, 3200);
  window.addEventListener("pageshow", function () {
    hidePreloader();
    refreshScrollTriggers();
  });

  /* Zoom Gallery screenshot */
  if (typeof $.fn.magnificPopup !== "undefined" && $(".gallery-items").length) {
    $(".gallery-items").magnificPopup({
      delegate: "a",
      type: "image",
      closeOnContentClick: false,
      closeBtnInside: false,
      mainClass: "mfp-with-zoom",
      image: {
        verticalFit: true,
      },
      gallery: {
        enabled: true,
      },
      zoom: {
        enabled: true,
        duration: 300,
        opener: function (element) {
          return element.find("img");
        },
      },
    });
  }

  /* Project single page photo viewer dialog */
  function initProjectPhotoViewer() {
    var $container = $(".page-project-single .project-single-content");
    if (!$container.length) {
      return;
    }

    var photos = [];

    $container
      .find(".page-single-image figure, .project-before-after-figure")
      .each(function () {
        var $figure = $(this);
        var $img = $figure.find("img").first();
        if (!$img.length) {
          return;
        }

        var src = $img.attr("src");
        if (!src) {
          return;
        }

        var label = $figure.find(".project-before-after-label").first().text().trim();
        var alt = $img.attr("alt") || "";
        var index = photos.length;

        photos.push({
          src: src,
          alt: alt,
          label: label,
          caption: label ? label + ": " + alt : alt,
        });

        $figure
          .addClass("project-photo-trigger")
          .attr({
            "data-photo-index": index,
            role: "button",
            tabindex: "0",
            "aria-label": "View photo" + (alt ? ": " + alt : ""),
          });
      });

    if (!photos.length) {
      return;
    }

    if (!$("#projectPhotoViewer").length) {
      $("body").append(
        '<div id="projectPhotoViewer" class="project-photo-viewer" hidden aria-hidden="true" role="dialog" aria-modal="true" aria-label="Project photo viewer">' +
          '<div class="project-photo-viewer-backdrop" data-photo-viewer-close></div>' +
          '<div class="project-photo-viewer-dialog">' +
            '<button type="button" class="project-photo-viewer-close" aria-label="Close photo viewer">&times;</button>' +
            '<button type="button" class="project-photo-viewer-nav project-photo-viewer-prev" aria-label="Previous photo">&#10094;</button>' +
            '<button type="button" class="project-photo-viewer-nav project-photo-viewer-next" aria-label="Next photo">&#10095;</button>' +
            '<figure class="project-photo-viewer-figure">' +
              '<img class="project-photo-viewer-image" alt="">' +
              '<figcaption class="project-photo-viewer-caption"></figcaption>' +
            '</figure>' +
            '<p class="project-photo-viewer-counter" aria-live="polite"></p>' +
          "</div>" +
        "</div>"
      );
    }

    var $viewer = $("#projectPhotoViewer");
    var $image = $viewer.find(".project-photo-viewer-image");
    var $caption = $viewer.find(".project-photo-viewer-caption");
    var $counter = $viewer.find(".project-photo-viewer-counter");
    var currentIndex = 0;
    var lastFocus = null;

    function showPhoto(index) {
      currentIndex = index;
      var photo = photos[currentIndex];
      $image.attr({ src: photo.src, alt: photo.alt });
      $caption.text(photo.caption);
      $counter.text(currentIndex + 1 + " / " + photos.length);
      $viewer
        .find(".project-photo-viewer-prev")
        .prop("disabled", currentIndex === 0);
      $viewer
        .find(".project-photo-viewer-next")
        .prop("disabled", currentIndex === photos.length - 1);
    }

    function openViewer(index) {
      lastFocus = document.activeElement;
      showPhoto(index);
      $viewer.removeAttr("hidden").attr("aria-hidden", "false");
      $("body").addClass("project-photo-viewer-open");
      $viewer.find(".project-photo-viewer-close").trigger("focus");
    }

    function closeViewer() {
      $viewer.attr({ hidden: "hidden", "aria-hidden": "true" });
      $("body").removeClass("project-photo-viewer-open");
      $image.removeAttr("src").attr("alt", "");
      if (lastFocus) {
        $(lastFocus).trigger("focus");
      }
    }

    function showRelative(step) {
      var nextIndex = currentIndex + step;
      if (nextIndex >= 0 && nextIndex < photos.length) {
        showPhoto(nextIndex);
      }
    }

    $container.on("click", ".project-photo-trigger", function (event) {
      event.preventDefault();
      openViewer(parseInt($(this).attr("data-photo-index"), 10));
    });

    $container.on("keydown", ".project-photo-trigger", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openViewer(parseInt($(this).attr("data-photo-index"), 10));
      }
    });

    $viewer.on("click", "[data-photo-viewer-close], .project-photo-viewer-close", function () {
      closeViewer();
    });

    $viewer.on("click", ".project-photo-viewer-prev", function () {
      showRelative(-1);
    });

    $viewer.on("click", ".project-photo-viewer-next", function () {
      showRelative(1);
    });

    $viewer.on("click", ".project-photo-viewer-dialog", function (event) {
      event.stopPropagation();
    });

    $(document).on("keydown.projectPhotoViewer", function (event) {
      if ($viewer.attr("aria-hidden") === "true") {
        return;
      }

      if (event.key === "Escape") {
        closeViewer();
      } else if (event.key === "ArrowLeft") {
        showRelative(-1);
      } else if (event.key === "ArrowRight") {
        showRelative(1);
      }
    });
  }

  initProjectPhotoViewer();

  function ensureFormToastContainer() {
    var $container = $("#formToastContainer");
    if (!$container.length) {
      $container = $(
        '<div id="formToastContainer" class="toast-container position-fixed top-0 end-0 p-3 form-toast-container"></div>'
      );
      $("body").append($container);
    }
    return $container;
  }

  function showFormToast(message, type) {
    type = type || "success";
    var $container = ensureFormToastContainer();
    var $toast = $(
      '<div class="toast form-toast form-toast--' +
        type +
        '" role="alert" aria-live="assertive" aria-atomic="true"></div>'
    );
    var $body = $('<div class="toast-body d-flex align-items-center gap-3"></div>');
    var iconClass =
      type === "success" ? "fa-solid fa-circle-check" : "fa-solid fa-circle-exclamation";

    $body.append(
      '<span class="form-toast__icon" aria-hidden="true"><i class="' +
        iconClass +
        '"></i></span>'
    );
    $body.append($('<span class="form-toast__message"></span>').text(message));
    $body.append(
      '<button type="button" class="btn-close ms-auto" data-bs-dismiss="toast" aria-label="Close"></button>'
    );
    $toast.append($body);
    $container.append($toast);

    var toast = bootstrap.Toast.getOrCreateInstance($toast[0], {
      autohide: true,
      delay: 5000,
    });

    $toast[0].addEventListener("hidden.bs.toast", function () {
      $toast.remove();
    });

    toast.show();
  }

  window.grainguysShowFormToast = showFormToast;

  function web3formsConfigured() {
    return (
      WEB3FORMS_ACCESS_KEY &&
      WEB3FORMS_ACCESS_KEY !== "REPLACE_WITH_YOUR_ACCESS_KEY"
    );
  }

  function setFormSubmitting($form, isSubmitting) {
    $form.find('button[type="submit"]').prop("disabled", isSubmitting);
  }

  function submitToWeb3Forms($form, subject, successMessage) {
    if (!web3formsConfigured()) {
      showFormToast(
        "Form is not configured yet. Please call or email us instead.",
        "error"
      );
      return;
    }

    var formEl = $form[0];
    var formData = new FormData(formEl);

    // Honeypot — bots that fill hidden botcheck never get a success toast
    var botcheck = formData.get("botcheck");
    if (botcheck) {
      formEl.reset();
      showFormToast("Thank you for your enquiry!", "success");
      return;
    }

    formData.set("access_key", WEB3FORMS_ACCESS_KEY);
    formData.set("subject", subject);
    formData.set("from_name", "GrainGuys website");

    var email = formData.get("email");
    if (email) {
      formData.set("replyto", String(email));
    }

    var fname = formData.get("fname");
    var lname = formData.get("lname");
    var name = formData.get("name");
    if (fname || lname) {
      formData.set(
        "name",
        [fname, lname]
          .filter(Boolean)
          .map(String)
          .join(" ")
          .trim()
      );
    } else if (name) {
      formData.set("name", String(name));
    }

    setFormSubmitting($form, true);

    fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      body: formData,
    })
      .then(function (response) {
        return response.json().then(function (data) {
          return { ok: response.ok, data: data };
        });
      })
      .then(function (result) {
        if (result.ok && result.data && result.data.success) {
          formEl.reset();
          $form.find("#msgSubmit").removeClass().addClass("h3 hidden").text("");
          showFormToast(successMessage, "success");
          $form.trigger("grainguys:form-success");
        } else {
          var errMsg =
            (result.data && result.data.message) ||
            "Something went wrong. Please try again or call us.";
          showFormToast(errMsg, "error");
        }
      })
      .catch(function () {
        showFormToast(
          "Could not send your message. Please try again or call us.",
          "error"
        );
      })
      .finally(function () {
        setFormSubmitting($form, false);
      });
  }

  /* Contact form validation */
  var $contactform = $("#contactForm");
  if ($contactform.length) {
    $contactform.validator({ focus: false }).on("submit", function (event) {
      if (!event.isDefaultPrevented()) {
        event.preventDefault();
        submitToWeb3Forms(
          $contactform,
          "New GrainGuys contact form message",
          "Thank you for your enquiry!"
        );
      }
    });
  }
  /* Contact form validation end */

  /* Quote / appointment form validation */
  var $requestquoteForm = $("#requestquoteForm");
  if ($requestquoteForm.length) {
    $requestquoteForm.validator({ focus: false }).on("submit", function (event) {
      if (!event.isDefaultPrevented()) {
        event.preventDefault();
        submitToWeb3Forms(
          $requestquoteForm,
          "New GrainGuys quote request",
          "Thank you for your enquiry!"
        );
      }
    });
  }
  /* Quote / appointment form validation end */

  /* Animated Wow Js — wait for deferred wow.min.js */
  function initWow() {
    if (prefersReducedMotion) {
      forceShowMotionContent();
      return;
    }
    if (typeof WOW !== "undefined") {
      new WOW().init();
    } else {
      forceShowMotionContent();
    }
  }
  if ("requestIdleCallback" in window) {
    requestIdleCallback(initWow, { timeout: 1500 });
  } else {
    $window.on("load", initWow);
  }

  /* Service Entry Step Item Active Start */
  var $service_solution_steps = $(".service-solution-steps");
  if ($service_solution_steps.length) {
    var $service_step = $service_solution_steps.find(
      ".service-solution-step-item"
    );

    if ($service_step.length) {
      $service_step.on({
        mouseenter: function () {
          if (!$(this).hasClass("active")) {
            $service_step.removeClass("active");
            $(this).addClass("active");
          }
        },
        mouseleave: function () {
          // Optional: Add logic for mouse leave if needed
        },
      });
    }
  }
  /*Service Entry Step Item Active End  */
})(jQuery);

// jalaliDatepicker removed for English site
