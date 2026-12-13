/**
 * GrainGuys contact inquiry wizard
 * Multi-step guided enquiry → populates #contactForm for existing Web3Forms submit.
 */
(function ($) {
  "use strict";

  var $root = $("#contactWizard");
  if (!$root.length) {
    return;
  }

  var $form = $("#contactForm");
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var SERVICES = [
    {
      id: "general_repairs",
      label: "General Repairs & Maintenance",
      blurb: "Fixes and upkeep to keep your home in shape.",
      icon: "images/icon-service-item-1.svg",
    },
    {
      id: "furniture_assembly",
      label: "Furniture Assembly",
      blurb: "Flat-pack and furniture built right first time.",
      icon: "images/icon-service-item-2.svg",
    },
    {
      id: "painting",
      label: "Painting & Decorating",
      blurb: "Clean interior painting and finishing.",
      icon: "images/icon-service-item-3.svg",
    },
    {
      id: "kitchen_fitting",
      label: "Kitchen Fitting",
      blurb: "Cabinets, worktops and units fitted carefully.",
      icon: "images/icon-service-item-6.svg",
    },
    {
      id: "flooring",
      label: "Flooring & Tiling",
      blurb: "Laminate, timber, tiles and wall tiling.",
      icon: "images/icon-service-item-4.svg",
    },
    {
      id: "woodwork",
      label: "Custom Woodwork",
      blurb: "Shelving, built-ins and bespoke storage.",
      icon: "images/icon-service-item-5.svg",
    },
    {
      id: "shop_counter",
      label: "Shop Counter Construction",
      blurb: "Retail counters and commercial joinery.",
      icon: "images/icon-service-item-7.svg",
    },
    {
      id: "general",
      label: "General Handyman Services",
      blurb: "Odd jobs, mounting and mixed snag lists.",
      icon: "images/icon-service-item-8.svg",
    },
  ];

  var DETAILS_BY_SERVICE = {
    general_repairs: [
      { id: "plumbing", label: "Plumbing fixes" },
      { id: "doors_windows", label: "Doors & windows" },
      { id: "patch_surface", label: "Patch & surface repairs" },
      { id: "cabinet_fixture", label: "Cabinet & fixture fixes" },
      { id: "silicone", label: "Silicone & sealant" },
      { id: "fence_gate", label: "Fence & gate" },
      { id: "landlord", label: "Landlord maintenance" },
      { id: "odd_jobs", label: "General odd jobs" },
    ],
    furniture_assembly: [
      { id: "flat_pack", label: "Flat-pack furniture" },
      { id: "wardrobes", label: "Wardrobes & storage" },
      { id: "beds", label: "Beds & bedroom" },
      { id: "office", label: "Office & desks" },
      { id: "wall_mounted", label: "Wall-mounted units" },
      { id: "garden", label: "Garden furniture" },
      { id: "kitchen_units", label: "Kitchen & utility units" },
      { id: "multi", label: "Multi-item booking" },
    ],
    painting: [
      { id: "walls_ceilings", label: "Walls & ceilings" },
      { id: "woodwork_trim", label: "Woodwork & trim" },
      { id: "feature_wall", label: "Feature walls & colour" },
      { id: "prep", label: "Preparation & filling" },
      { id: "rental", label: "Rental redecoration" },
      { id: "commercial", label: "Small commercial" },
    ],
    kitchen_fitting: [
      { id: "full_kitchen", label: "Full kitchen fitting" },
      { id: "units", label: "Cabinets & units" },
      { id: "worktops", label: "Worktops" },
      { id: "finishing", label: "End panels & plinths" },
      { id: "refit", label: "Kitchen refit / replace" },
    ],
    flooring: [
      { id: "laminate", label: "Laminate & LVP" },
      { id: "hardwood", label: "Hardwood / engineered" },
      { id: "ceramic", label: "Ceramic & porcelain" },
      { id: "wall_tiling", label: "Kitchen / bathroom wall tiling" },
      { id: "subfloor", label: "Subfloor prep & levelling" },
      { id: "repair", label: "Repair & replacement" },
    ],
    woodwork: [
      { id: "alcove", label: "Alcove shelving" },
      { id: "media_wall", label: "Media wall" },
      { id: "wardrobes", label: "Wardrobes & built-ins" },
      { id: "cabinetry", label: "Custom cabinetry" },
      { id: "office_storage", label: "Office storage" },
      { id: "other_bespoke", label: "Other bespoke timber" },
    ],
    shop_counter: [
      { id: "retail", label: "Retail / shop counter" },
      { id: "reception", label: "Reception desk" },
      { id: "checkout", label: "Checkout area" },
      { id: "display", label: "Display unit" },
    ],
    general: [
      { id: "mounting", label: "Mounting & installation" },
      { id: "snag", label: "Odd jobs & snag list" },
      { id: "mixed", label: "Mix of handyman jobs" },
      { id: "advise", label: "Not sure — advise me" },
    ],
  };

  var URGENCY_OPTIONS = [
    {
      id: "standard",
      label: "Standard",
      blurb: "Normal scheduling works for me",
      icon: "fa-calendar",
    },
    {
      id: "urgent",
      label: "Urgent",
      blurb: "I’d like this done as soon as possible",
      icon: "fa-bolt",
    },
    {
      id: "flexible",
      label: "Flexible",
      blurb: "Happy to work around your diary",
      icon: "fa-clock",
    },
  ];

  var STEP_META = [
    { id: "service", title: "What do you need help with?", hint: "Choose the service that best matches your project." },
    { id: "details", title: "What should we focus on?", hint: "Select all that apply — you can refine the message later." },
    { id: "logistics", title: "Where and when?", hint: "Helps us quote accurately for Birmingham & the West Midlands." },
    { id: "contact", title: "Review & send", hint: "We’ve drafted your enquiry — edit anything before sending." },
  ];

  var state = {
    stepIndex: 0,
    service: null,
    details: [],
    location: "",
    urgency: null,
    messageDirty: false,
  };

  var $progressFill = $root.find("[data-wizard-progress-fill]");
  var $progressLabel = $root.find("[data-wizard-progress-label]");
  var $stepTitle = $root.find("[data-wizard-step-title]");
  var $stepHint = $root.find("[data-wizard-step-hint]");
  var $panels = $root.find("[data-wizard-panel]");
  var $btnBack = $root.find("[data-wizard-back]");
  var $btnNext = $root.find("[data-wizard-next]");
  var $btnSubmit = $root.find("[data-wizard-submit]");
  var $serviceGrid = $root.find("[data-wizard-services]");
  var $detailsGrid = $root.find("[data-wizard-details]");
  var $urgencyGrid = $root.find("[data-wizard-urgency]");
  var $locationInput = $form.find("#wizard-location");
  var $message = $form.find("#message");
  var $stepError = $root.find("[data-wizard-step-error]");
  var $summary = $root.find("[data-wizard-summary]");

  function serviceById(id) {
    for (var i = 0; i < SERVICES.length; i++) {
      if (SERVICES[i].id === id) {
        return SERVICES[i];
      }
    }
    return null;
  }

  function detailLabel(serviceId, detailId) {
    var list = DETAILS_BY_SERVICE[serviceId] || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === detailId) {
        return list[i].label;
      }
    }
    return detailId;
  }

  function urgencyLabel(id) {
    for (var i = 0; i < URGENCY_OPTIONS.length; i++) {
      if (URGENCY_OPTIONS[i].id === id) {
        return URGENCY_OPTIONS[i].label;
      }
    }
    return id;
  }

  function showStepError(msg) {
    if (!msg) {
      $stepError.text("").attr("hidden", true);
      return;
    }
    $stepError.text(msg).removeAttr("hidden");
    var el = $stepError.get(0);
    if (el && typeof el.scrollIntoView === "function") {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
        block: "center",
      });
    }
  }

  function refreshSelected($container, attr, selectedIds) {
    var selected = Array.isArray(selectedIds) ? selectedIds : [selectedIds];
    $container.children().each(function () {
      var id = $(this).attr(attr);
      var isOn = selected.indexOf(id) !== -1;
      $(this).toggleClass("is-selected", isOn).attr("aria-pressed", isOn ? "true" : "false");
    });
  }

  function renderServices() {
    var html = SERVICES.map(function (svc) {
      var selected = state.service === svc.id;
      return (
        '<button type="button" class="wizard-option-card' +
        (selected ? " is-selected" : "") +
        '" data-service-id="' +
        svc.id +
        '" aria-pressed="' +
        (selected ? "true" : "false") +
        '">' +
        '<span class="wizard-option-card__icon" aria-hidden="true"><img src="' +
        svc.icon +
        '" alt="" width="32" height="32" loading="lazy" decoding="async"></span>' +
        '<span class="wizard-option-card__body">' +
        "<strong>" +
        svc.label +
        "</strong>" +
        "<small>" +
        svc.blurb +
        "</small>" +
        "</span>" +
        '<span class="wizard-option-card__check" aria-hidden="true"><i class="fa-solid fa-check"></i></span>' +
        "</button>"
      );
    }).join("");
    $serviceGrid.html(html);
  }

  function renderDetails() {
    var list = DETAILS_BY_SERVICE[state.service] || [];
    var html = list
      .map(function (item) {
        var selected = state.details.indexOf(item.id) !== -1;
        return (
          '<button type="button" class="wizard-chip' +
          (selected ? " is-selected" : "") +
          '" data-detail-id="' +
          item.id +
          '" aria-pressed="' +
          (selected ? "true" : "false") +
          '">' +
          '<span class="wizard-chip__check" aria-hidden="true"><i class="fa-solid fa-check"></i></span>' +
          "<span>" +
          item.label +
          "</span>" +
          "</button>"
        );
      })
      .join("");
    $detailsGrid.html(html);
  }

  function renderUrgency() {
    var html = URGENCY_OPTIONS.map(function (opt) {
      var selected = state.urgency === opt.id;
      return (
        '<button type="button" class="wizard-option-card wizard-option-card--compact' +
        (selected ? " is-selected" : "") +
        '" data-urgency-id="' +
        opt.id +
        '" aria-pressed="' +
        (selected ? "true" : "false") +
        '">' +
        '<span class="wizard-option-card__icon" aria-hidden="true"><i class="fa-solid ' +
        opt.icon +
        '"></i></span>' +
        '<span class="wizard-option-card__body">' +
        "<strong>" +
        opt.label +
        "</strong>" +
        "<small>" +
        opt.blurb +
        "</small>" +
        "</span>" +
        '<span class="wizard-option-card__check" aria-hidden="true"><i class="fa-solid fa-check"></i></span>' +
        "</button>"
      );
    }).join("");
    $urgencyGrid.html(html);
  }

  function buildMessage() {
    var svc = serviceById(state.service);
    var serviceName = svc ? svc.label : "handyman help";
    var detailText = "";
    if (state.details.length) {
      detailText = state.details
        .map(function (id) {
          return detailLabel(state.service, id);
        })
        .join(", ");
    }
    var location = (state.location || "").trim() || "Birmingham / the West Midlands";
    var urgency = state.urgency
      ? urgencyLabel(state.urgency).toLowerCase()
      : "standard";

    var lines = [];
    lines.push("Hi GrainGuys,");
    lines.push("");
    lines.push(
      "I’m looking for help with " +
        serviceName.toLowerCase() +
        " at " +
        location +
        "."
    );
    if (detailText) {
      lines.push("In particular, I need: " + detailText + ".");
    }
    if (urgency === "urgent") {
      lines.push("Timing is fairly urgent — I’d appreciate the earliest practical date.");
    } else if (urgency === "flexible") {
      lines.push("Timing is flexible; I’m happy to work around your availability.");
    } else {
      lines.push("Standard timing is fine for this job.");
    }
    lines.push("");
    lines.push(
      "Please could you provide a free quote? I’m happy to share photos or more detail if helpful."
    );
    lines.push("");
    lines.push("Thanks,");

    var fname = ($form.find("#fname").val() || "").trim();
    var lname = ($form.find("#lname").val() || "").trim();
    var fullName = [fname, lname].filter(Boolean).join(" ");
    if (fullName) {
      lines.push(fullName);
    }

    return lines.join("\n");
  }

  function syncGeneratedMessage(force) {
    if (!force && state.messageDirty) {
      return;
    }
    $message.val(buildMessage());
    state.messageDirty = false;
  }

  function syncHiddenFields() {
    $form.find("#wizard-services").val(state.service || "");
    $form.find("#wizard-urgency").val(state.urgency || "");
    $form.find("#wizard-details").val(
      state.details
        .map(function (id) {
          return detailLabel(state.service, id);
        })
        .join("; ")
    );
    state.location = ($locationInput.val() || "").trim();
    $form.find("#wizard-location-sync").val(state.location);
  }

  function updateSummary() {
    var svc = serviceById(state.service);
    var details =
      state.details.length > 0
        ? state.details
            .map(function (id) {
              return detailLabel(state.service, id);
            })
            .join(", ")
        : "General enquiry";
    var html =
      '<dl class="wizard-summary">' +
      "<div><dt>Service</dt><dd>" +
      (svc ? svc.label : "—") +
      "</dd></div>" +
      "<div><dt>Focus</dt><dd>" +
      details +
      "</dd></div>" +
      "<div><dt>Location</dt><dd>" +
      (state.location || "—") +
      "</dd></div>" +
      "<div><dt>Timing</dt><dd>" +
      (state.urgency ? urgencyLabel(state.urgency) : "—") +
      "</dd></div>" +
      "</dl>";
    $summary.html(html);
  }

  function validateStep(index) {
    if (index === 0) {
      if (!state.service) {
        return "Please choose a service to continue.";
      }
    } else if (index === 1) {
      if (!state.details.length) {
        return "Select at least one focus area, or choose the closest match.";
      }
    } else if (index === 2) {
      state.location = ($locationInput.val() || "").trim();
      if (!state.location) {
        return "Please enter your project location (area or postcode).";
      }
      if (!state.urgency) {
        return "Please choose how urgent the work is.";
      }
    }
    return "";
  }

  function setStep(index, opts) {
    opts = opts || {};
    var total = STEP_META.length;
    if (index < 0 || index >= total) {
      return;
    }

    state.stepIndex = index;
    showStepError("");

    var meta = STEP_META[index];
    $stepTitle.text(meta.title);
    $stepHint.text(meta.hint);
    $progressLabel.text("Step " + (index + 1) + " of " + total);
    $progressFill.css("width", ((index + 1) / total) * 100 + "%");
    $root.find("[data-wizard-dot]").each(function () {
      var i = parseInt($(this).attr("data-wizard-dot"), 10);
      $(this)
        .toggleClass("is-active", i === index)
        .toggleClass("is-complete", i < index)
        .attr("aria-current", i === index ? "step" : null);
    });

    $panels.each(function () {
      var panelIndex = parseInt($(this).attr("data-wizard-panel"), 10);
      var isActive = panelIndex === index;
      $(this).toggleClass("is-active", isActive).attr("hidden", !isActive);
      if (isActive && !prefersReducedMotion && !opts.skipAnim) {
        $(this).removeClass("wizard-panel--enter");
        // force reflow for enter animation
        void this.offsetWidth;
        $(this).addClass("wizard-panel--enter");
      }
    });

    if (index === 1) {
      renderDetails();
    }
    if (index === 3) {
      syncHiddenFields();
      updateSummary();
      syncGeneratedMessage(false);
    }

    $btnBack.prop("disabled", index === 0);
    if (index > 0) {
      $btnBack.removeAttr("hidden");
    } else {
      $btnBack.attr("hidden", true);
    }
    if (index < total - 1) {
      $btnNext.removeAttr("hidden");
    } else {
      $btnNext.attr("hidden", true);
    }
    if (index === total - 1) {
      $btnSubmit.removeAttr("hidden");
    } else {
      $btnSubmit.attr("hidden", true);
    }

    $root.attr("data-step", meta.id);

    if (!opts.skipFocus) {
      window.setTimeout(function () {
        $stepTitle.attr("tabindex", "-1").focus();
      }, prefersReducedMotion ? 0 : 180);
    }
  }

  function goNext() {
    var err = validateStep(state.stepIndex);
    if (err) {
      showStepError(err);
      return;
    }
    showStepError("");
    if (state.stepIndex === 2) {
      syncHiddenFields();
      state.messageDirty = false;
    }
    setStep(state.stepIndex + 1);
  }

  function goBack() {
    showStepError("");
    if (state.stepIndex === 2) {
      state.location = ($locationInput.val() || "").trim();
    }
    setStep(Math.max(0, state.stepIndex - 1));
  }

  function resetWizard(opts) {
    opts = opts || {};
    state = {
      stepIndex: 0,
      service: null,
      details: [],
      location: "",
      urgency: null,
      messageDirty: false,
    };
    $locationInput.val("");
    renderServices();
    renderUrgency();
    renderDetails();
    showStepError("");
    setStep(0, { skipFocus: !!opts.skipFocus, skipAnim: true });
  }

  function applyQueryPrefill() {
    var params = new URLSearchParams(window.location.search);
    var serviceParam = params.get("service");
    if (!serviceParam) {
      return;
    }
    var match = serviceById(serviceParam);
    if (!match) {
      return;
    }
    state.service = match.id;
    state.details = [];
    state.messageDirty = false;
    renderServices();
    setStep(1, { skipFocus: true, skipAnim: true });
  }

  // Events — update selection in place so keyboard focus is preserved
  $serviceGrid.on("click", "[data-service-id]", function () {
    var id = $(this).attr("data-service-id");
    if (state.service !== id) {
      state.service = id;
      state.details = [];
      state.messageDirty = false;
    }
    refreshSelected($serviceGrid, "data-service-id", state.service);
    showStepError("");
  });

  $detailsGrid.on("click", "[data-detail-id]", function () {
    var id = $(this).attr("data-detail-id");
    var idx = state.details.indexOf(id);
    if (idx === -1) {
      state.details.push(id);
    } else {
      state.details.splice(idx, 1);
    }
    state.messageDirty = false;
    refreshSelected($detailsGrid, "data-detail-id", state.details);
    showStepError("");
  });

  $urgencyGrid.on("click", "[data-urgency-id]", function () {
    state.urgency = $(this).attr("data-urgency-id");
    state.messageDirty = false;
    refreshSelected($urgencyGrid, "data-urgency-id", state.urgency);
    showStepError("");
  });

  $locationInput.on("input", function () {
    state.location = ($(this).val() || "").trim();
    state.messageDirty = false;
  });

  $message.on("input", function () {
    state.messageDirty = true;
  });

  $form.find("#fname, #lname").on("input", function () {
    if (!state.messageDirty && state.stepIndex === 3) {
      syncGeneratedMessage(true);
    }
  });

  $root.find("[data-wizard-regen]").on("click", function () {
    syncHiddenFields();
    syncGeneratedMessage(true);
  });

  $btnNext.on("click", goNext);
  $btnBack.on("click", goBack);

  // Prevent accidental early submit via Enter on text inputs only.
  // Option cards/chips are <button>s — let Enter/Space activate them normally.
  $form.on("keydown", function (event) {
    if (event.key !== "Enter") {
      return;
    }
    var target = event.target;
    var tag = (target && target.tagName) || "";
    if (tag === "TEXTAREA" || tag === "BUTTON" || tag === "A") {
      return;
    }
    if (state.stepIndex < STEP_META.length - 1) {
      event.preventDefault();
      goNext();
    }
  });

  $form.on("submit", function () {
    syncHiddenFields();
    if (!state.messageDirty) {
      syncGeneratedMessage(true);
    }
  });

  $form.on("grainguys:form-success", function () {
    resetWizard({ skipFocus: true });
  });

  // Init
  renderServices();
  renderUrgency();
  setStep(0, { skipFocus: true, skipAnim: true });
  applyQueryPrefill();
})(jQuery);
