(function ($) {
  "use strict";

  var $wizard = $("#bookingWizard");
  if (!$wizard.length) {
    return;
  }

  var WEB3FORMS_ACCESS_KEY =
    typeof window.GRAINGUYS_WEB3FORMS_KEY === "string"
      ? window.GRAINGUYS_WEB3FORMS_KEY
      : null;
  var WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Soft service-area outward codes (Birmingham / West Midlands / surrounding)
  var SERVICE_AREA_PREFIXES = [
    "B",
    "CV",
    "DY",
    "WS",
    "WV",
    "WR",
    "TF",
    "SY",
  ];

  var UK_PHONE_RE =
    /^(?:(?:\+44\s?|0)(?:7\d{3}|\d{4})\s?\d{3}\s?\d{3}|(?:\+44\s?|0)\d{3,4}\s?\d{3,4}\s?\d{3,4})$/;

  var TIME_WINDOW_LABELS = {
    morning: "Morning (8:00–12:00)",
    afternoon: "Afternoon (12:00–16:00)",
    late_afternoon: "Late afternoon (16:00–18:00)",
    flexible: "Flexible / anytime",
  };

  var URGENCY_LABELS = {
    standard: "Standard",
    urgent: "Urgent",
    flexible: "Flexible",
  };

  var PROPERTY_LABELS = {
    house: "House",
    flat: "Flat / apartment",
    bungalow: "Bungalow",
    commercial: "Commercial / shop",
    other: "Other",
  };

  var CONTACT_LABELS = {
    phone: "Phone call",
    text: "Text / SMS",
    email: "Email",
    any: "Any",
  };

  var currentStep = 1;
  var totalSteps = 6;
  var submitting = false;
  var lastSubmitKey = "";

  var $form = $("#bookingForm");
  var $back = $("#bookingBack");
  var $next = $("#bookingNext");
  var $submit = $("#bookingSubmit");
  var $confirmation = $("#bookingConfirmation");

  function getAccessKey() {
    if (WEB3FORMS_ACCESS_KEY) {
      return WEB3FORMS_ACCESS_KEY;
    }
    // Reuse key from function.js if exposed; otherwise read from shared constant via DOM-less fallback
    try {
      var scripts = document.querySelectorAll("script");
      for (var i = 0; i < scripts.length; i++) {
        var src = scripts[i].getAttribute("src") || "";
        if (src.indexOf("function.js") !== -1) {
          break;
        }
      }
    } catch (e) {
      /* ignore */
    }
    return null;
  }

  function generateBookingReference() {
    var now = new Date();
    var pad = function (n) {
      return (n < 10 ? "0" : "") + n;
    };
    var datePart =
      String(now.getFullYear()).slice(-2) +
      pad(now.getMonth() + 1) +
      pad(now.getDate());
    var rand = Math.floor(Math.random() * 9000) + 1000;
    return "GG-" + datePart + "-" + rand;
  }

  function todayISODate() {
    var d = new Date();
    var pad = function (n) {
      return (n < 10 ? "0" : "") + n;
    };
    return (
      d.getFullYear() +
      "-" +
      pad(d.getMonth() + 1) +
      "-" +
      pad(d.getDate())
    );
  }

  function formatDisplayDate(iso) {
    if (!iso) {
      return "—";
    }
    var parts = String(iso).split("-");
    if (parts.length !== 3) {
      return iso;
    }
    var d = new Date(
      Number(parts[0]),
      Number(parts[1]) - 1,
      Number(parts[2])
    );
    if (isNaN(d.getTime())) {
      return iso;
    }
    try {
      return d.toLocaleDateString("en-GB", {
        weekday: "short",
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Europe/London",
      });
    } catch (e) {
      return iso;
    }
  }

  function normalizePostcode(value) {
    return String(value || "")
      .toUpperCase()
      .replace(/\s+/g, " ")
      .trim();
  }

  function parsePostcode(value) {
    var cleaned = normalizePostcode(value).replace(/\s/g, "");
    var match = cleaned.match(/^([A-Z]{1,2}\d[A-Z\d]?)(\d[A-Z]{2})$/i);
    if (!match) {
      return null;
    }
    return {
      outward: match[1].toUpperCase(),
      inward: match[2].toUpperCase(),
      formatted: match[1].toUpperCase() + " " + match[2].toUpperCase(),
    };
  }

  function isInSoftServiceArea(outward) {
    var o = String(outward || "").toUpperCase();
    for (var i = 0; i < SERVICE_AREA_PREFIXES.length; i++) {
      var prefix = SERVICE_AREA_PREFIXES[i];
      if (o === prefix || o.indexOf(prefix) === 0) {
        // Avoid matching single-letter "B" against non-B codes: prefix "B" must be B + digit
        if (prefix === "B") {
          if (/^B\d/i.test(o)) {
            return true;
          }
          continue;
        }
        return true;
      }
    }
    return false;
  }

  function showError($el, message) {
    if (!$el || !$el.length) {
      return;
    }
    $el.text(message || "").prop("hidden", !message);
  }

  function clearStepErrors(step) {
    $wizard
      .find('.booking-step[data-step="' + step + '"] .booking-field-error')
      .each(function () {
        $(this).text("").prop("hidden", true);
      });
    $("#postcodeWarn").text("").prop("hidden", true);
    $("#serviceError").text("").prop("hidden", true);
  }

  function getSelectedService() {
    return {
      value: $("#bookingService").val(),
      label: $("#bookingServiceLabel").val(),
    };
  }

  function updateConditionalFields() {
    var service = getSelectedService().value;
    $(".booking-conditional").each(function () {
      var $field = $(this);
      var showFor = String($field.attr("data-show-for") || "").split(/\s+/);
      var show = service && showFor.indexOf(service) !== -1;
      $field.prop("hidden", !show);
      if (!show) {
        $field.find("input, select, textarea").val("");
      }
    });
  }

  function setStep(step) {
    currentStep = step;
    $wizard.attr("data-current-step", String(step));

    $wizard.find(".booking-step").each(function () {
      var $step = $(this);
      var n = Number($step.attr("data-step"));
      var active = n === step;
      $step.toggleClass("is-active", active);
      $step.prop("hidden", !active);
    });

    $wizard.find("[data-step-indicator]").each(function () {
      var $item = $(this);
      var n = Number($item.attr("data-step-indicator"));
      $item.toggleClass("is-active", n === step);
      $item.toggleClass("is-complete", n < step);
    });

    $back.prop("hidden", step <= 1);
    $next.prop("hidden", step >= totalSteps);
    $submit.prop("hidden", step !== totalSteps);

    if (step === 2) {
      updateConditionalFields();
    }
    if (step === 6) {
      renderSummary();
    }

    // Avoid jumping the page on first paint; only scroll when the user changes steps.
    if (!setStep._initialized) {
      setStep._initialized = true;
      return;
    }
    var $active = $wizard.find(".booking-step.is-active");
    if ($active.length && $wizard.length && $wizard.offset()) {
      var top = Math.max(0, Math.floor($wizard.offset().top - 96));
      try {
        window.scrollTo({ top: top, behavior: prefersReducedMotion ? "auto" : "smooth" });
      } catch (e) {
        window.scrollTo(0, top);
      }
    }
  }

  function validateStep(step) {
    clearStepErrors(step);
    var ok = true;

    if (step === 1) {
      var service = getSelectedService().value;
      if (!service) {
        showError($("#serviceError"), "Please select a service to continue.");
        ok = false;
      }
      return ok;
    }

    if (step === 2) {
      var desc = $.trim($("#jobDescription").val() || "");
      if (desc.length < 10) {
        showError(
          $("#jobDescriptionError"),
          "Please describe the work needed (at least a short sentence)."
        );
        ok = false;
      }
      if (!$("#propertyType").val()) {
        showError($("#propertyTypeError"), "Please select a property type.");
        ok = false;
      }
      if (!$("#jobUrgency").val()) {
        showError($("#jobUrgencyError"), "Please select urgency.");
        ok = false;
      }
      var svc = getSelectedService().value;
      if (svc === "furniture_assembly") {
        var count = Number($("#itemCount").val());
        if (!count || count < 1) {
          showError(
            $("#itemCountError"),
            "Please enter how many items need assembling."
          );
          ok = false;
        }
      }
      if (svc === "painting" || svc === "flooring") {
        if (!$.trim($("#affectedAreas").val() || "")) {
          showError(
            $("#affectedAreasError"),
            "Please tell us which rooms or areas are involved."
          );
          ok = false;
        }
      }
      return ok;
    }

    if (step === 3) {
      var parsed = parsePostcode($("#postcode").val());
      if (!parsed) {
        showError(
          $("#postcodeError"),
          "Please enter a valid UK postcode (e.g. B42 1AA)."
        );
        ok = false;
      } else {
        $("#postcode").val(parsed.formatted);
        if (!isInSoftServiceArea(parsed.outward)) {
          $("#postcodeWarn")
            .text(
              "This postcode looks outside our usual Birmingham / West Midlands coverage. You can still continue — we’ll confirm whether we can attend."
            )
            .prop("hidden", false);
        }
      }
      if (!$.trim($("#streetAddress").val() || "")) {
        showError($("#streetAddressError"), "Please enter the street address.");
        ok = false;
      }
      if (!$.trim($("#city").val() || "")) {
        showError($("#cityError"), "Please enter the city or town.");
        ok = false;
      }
      return ok;
    }

    if (step === 4) {
      var dateVal = $("#preferredDate").val();
      var minDate = todayISODate();
      if (!dateVal) {
        showError(
          $("#preferredDateError"),
          "Please choose a preferred date."
        );
        ok = false;
      } else if (dateVal < minDate) {
        showError(
          $("#preferredDateError"),
          "Preferred date must be today or later."
        );
        ok = false;
      }
      if (!$("#timeWindow").val()) {
        showError(
          $("#timeWindowError"),
          "Please select a preferred time window."
        );
        ok = false;
      }
      var alt = $("#altDate").val();
      if (alt && alt < minDate) {
        showError(
          $("#preferredDateError"),
          "Alternative date must be today or later."
        );
        ok = false;
      }
      return ok;
    }

    if (step === 5) {
      if ($.trim($("#customerName").val() || "").length < 2) {
        showError($("#customerNameError"), "Please enter your full name.");
        ok = false;
      }
      var email = $.trim($("#customerEmail").val() || "");
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        showError(
          $("#customerEmailError"),
          "Please enter a valid email address."
        );
        ok = false;
      }
      var phone = $.trim($("#customerPhone").val() || "");
      var phoneDigits = phone.replace(/[\s()-]/g, "");
      if (
        !phone ||
        (!UK_PHONE_RE.test(phone) &&
          !/^(\+44|0)\d{9,11}$/.test(phoneDigits))
      ) {
        showError(
          $("#customerPhoneError"),
          "Please enter a valid UK phone number."
        );
        ok = false;
      }
      if (!$("#contactMethod").val()) {
        showError(
          $("#contactMethodError"),
          "Please select a contact method."
        );
        ok = false;
      }
      return ok;
    }

    return true;
  }

  function collectData() {
    var service = getSelectedService();
    return {
      booking_reference: $("#bookingReference").val(),
      service: service.value,
      service_label: service.label,
      status: "Pending",
      job_description: $.trim($("#jobDescription").val() || ""),
      property_type: $("#propertyType").val(),
      property_type_label:
        PROPERTY_LABELS[$("#propertyType").val()] || $("#propertyType").val(),
      item_count: $("#itemCount").val(),
      affected_areas: $.trim($("#affectedAreas").val() || ""),
      business_type: $.trim($("#businessType").val() || ""),
      urgency: $("#jobUrgency").val(),
      urgency_label:
        URGENCY_LABELS[$("#jobUrgency").val()] || $("#jobUrgency").val(),
      postcode: normalizePostcode($("#postcode").val()),
      street_address: $.trim($("#streetAddress").val() || ""),
      city: $.trim($("#city").val() || ""),
      access_notes: $.trim($("#accessNotes").val() || ""),
      preferred_date: $("#preferredDate").val(),
      preferred_date_display: formatDisplayDate($("#preferredDate").val()),
      time_window: $("#timeWindow").val(),
      time_window_label:
        TIME_WINDOW_LABELS[$("#timeWindow").val()] ||
        $("#timeWindow").val(),
      alternative_date: $("#altDate").val(),
      alternative_date_display: formatDisplayDate($("#altDate").val()),
      name: $.trim($("#customerName").val() || ""),
      email: $.trim($("#customerEmail").val() || ""),
      phone: $.trim($("#customerPhone").val() || ""),
      preferred_contact: $("#contactMethod").val(),
      preferred_contact_label:
        CONTACT_LABELS[$("#contactMethod").val()] ||
        $("#contactMethod").val(),
      additional_notes: $.trim($("#additionalNotes").val() || ""),
      timezone: $("#bookingTimezone").val(),
    };
  }

  function renderSummary() {
    var d = collectData();
    var rows = [
      ["Service", d.service_label],
      ["Job description", d.job_description],
      ["Property type", d.property_type_label],
      ["Urgency", d.urgency_label],
    ];
    if (d.item_count) {
      rows.push(["Items to assemble", d.item_count]);
    }
    if (d.affected_areas) {
      rows.push(["Rooms / areas", d.affected_areas]);
    }
    if (d.business_type) {
      rows.push(["Business type", d.business_type]);
    }
    rows.push(
      [
        "Address",
        [d.street_address, d.city, d.postcode].filter(Boolean).join(", "),
      ],
      ["Access notes", d.access_notes || "—"],
      ["Preferred date", d.preferred_date_display],
      ["Time window", d.time_window_label],
      [
        "Alternative date",
        d.alternative_date ? d.alternative_date_display : "—",
      ],
      ["Name", d.name],
      ["Email", d.email],
      ["Phone", d.phone],
      ["Preferred contact", d.preferred_contact_label],
      ["Additional notes", d.additional_notes || "—"]
    );

    var html = '<dl class="booking-summary__list">';
    for (var i = 0; i < rows.length; i++) {
      html +=
        "<div class=\"booking-summary__row\">" +
        "<dt>" +
        escapeHtml(rows[i][0]) +
        "</dt>" +
        "<dd>" +
        escapeHtml(String(rows[i][1])) +
        "</dd>" +
        "</div>";
    }
    html += "</dl>";
    $("#bookingSummary").html(html);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message, type) {
    if (typeof window.grainguysShowFormToast === "function") {
      window.grainguysShowFormToast(message, type);
      return;
    }
    // Fallback minimal toast
    var $container = $(".form-toast-container");
    if (!$container.length) {
      $container = $(
        '<div class="form-toast-container toast-container position-fixed top-0 end-0 p-3" style="z-index:1080"></div>'
      );
      $("body").append($container);
    }
    var $toast = $(
      '<div class="toast form-toast form-toast--' +
        (type || "error") +
        ' show" role="alert"><div class="toast-body">' +
        escapeHtml(message) +
        "</div></div>"
    );
    $container.append($toast);
    setTimeout(function () {
      $toast.remove();
    }, 5000);
  }

  function resolveWeb3FormsKey() {
    // Prefer explicit global; else reuse the constant from function.js by reading its configured value
    if (
      typeof window.GRAINGUYS_WEB3FORMS_KEY === "string" &&
      window.GRAINGUYS_WEB3FORMS_KEY &&
      window.GRAINGUYS_WEB3FORMS_KEY !== "REPLACE_WITH_YOUR_ACCESS_KEY"
    ) {
      return window.GRAINGUYS_WEB3FORMS_KEY;
    }
    if (
      typeof window.__GG_WEB3FORMS_ACCESS_KEY__ === "string" &&
      window.__GG_WEB3FORMS_ACCESS_KEY__ &&
      window.__GG_WEB3FORMS_ACCESS_KEY__ !== "REPLACE_WITH_YOUR_ACCESS_KEY"
    ) {
      return window.__GG_WEB3FORMS_ACCESS_KEY__;
    }
    return null;
  }

  function buildEmailBody(d) {
    var lines = [
      "New GrainGuys appointment REQUEST (Pending confirmation)",
      "Booking reference: " + d.booking_reference,
      "Status: Pending",
      "",
      "Service: " + d.service_label,
      "Job description: " + d.job_description,
      "Property type: " + d.property_type_label,
      "Urgency: " + d.urgency_label,
    ];
    if (d.item_count) {
      lines.push("Items: " + d.item_count);
    }
    if (d.affected_areas) {
      lines.push("Areas: " + d.affected_areas);
    }
    if (d.business_type) {
      lines.push("Business type: " + d.business_type);
    }
    lines.push(
      "",
      "Address: " +
        [d.street_address, d.city, d.postcode].filter(Boolean).join(", "),
      "Access: " + (d.access_notes || "—"),
      "",
      "Preferred date: " + d.preferred_date_display,
      "Time window: " + d.time_window_label,
      "Alternative date: " +
        (d.alternative_date ? d.alternative_date_display : "—"),
      "Timezone: " + (d.timezone || "Europe/London"),
      "",
      "Customer: " + d.name,
      "Email: " + d.email,
      "Phone: " + d.phone,
      "Preferred contact: " + d.preferred_contact_label,
      "Notes: " + (d.additional_notes || "—")
    );
    return lines.join("\n");
  }

  function showConfirmation(d) {
    $form.prop("hidden", true);
    $wizard.find(".booking-progress").prop("hidden", true);
    $wizard.find(".booking-nav").prop("hidden", true);
    $confirmation.prop("hidden", false);
    $("#confirmReference").text(d.booking_reference);

    var detailsHtml =
      '<dl class="booking-summary__list">' +
      '<div class="booking-summary__row"><dt>Service</dt><dd>' +
      escapeHtml(d.service_label) +
      "</dd></div>" +
      '<div class="booking-summary__row"><dt>Preferred visit</dt><dd>' +
      escapeHtml(d.preferred_date_display) +
      " · " +
      escapeHtml(d.time_window_label) +
      "</dd></div>" +
      '<div class="booking-summary__row"><dt>Address</dt><dd>' +
      escapeHtml(
        [d.street_address, d.city, d.postcode].filter(Boolean).join(", ")
      ) +
      "</dd></div>" +
      '<div class="booking-summary__row"><dt>Contact</dt><dd>' +
      escapeHtml(d.name) +
      " · " +
      escapeHtml(d.phone) +
      "</dd></div>" +
      "</dl>";
    $("#confirmDetails").html(detailsHtml);

    try {
      if ($confirmation[0].scrollIntoView) {
        $confirmation[0].scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } catch (e) {
      /* ignore */
    }
  }

  function submitBooking(e) {
    if (e) {
      e.preventDefault();
    }
    if (submitting) {
      return;
    }
    if (!validateStep(5) || !validateStep(6)) {
      if (!validateStep(5)) {
        setStep(5);
      }
      return;
    }

    var d = collectData();
    if (!d.booking_reference) {
      d.booking_reference = generateBookingReference();
      $("#bookingReference").val(d.booking_reference);
    }

    var submitKey = d.booking_reference + "|" + d.email + "|" + d.preferred_date;
    if (submitKey === lastSubmitKey) {
      showToast("Your request was already submitted.", "success");
      showConfirmation(d);
      return;
    }

    var accessKey = resolveWeb3FormsKey();
    if (!accessKey) {
      showToast(
        "Form is not configured yet. Please call or email us instead.",
        "error"
      );
      return;
    }

    var botcheck = $form.find('[name="botcheck"]').is(":checked");
    if (botcheck) {
      showConfirmation(d);
      return;
    }

    submitting = true;
    $submit.prop("disabled", true).text("Sending…");

    var formData = new FormData();
    formData.set("access_key", accessKey);
    formData.set(
      "subject",
      "New GrainGuys appointment request [" + d.booking_reference + "]"
    );
    formData.set("from_name", "GrainGuys booking");
    formData.set("replyto", d.email);
    formData.set("booking_reference", d.booking_reference);
    formData.set("status", "Pending");
    formData.set("service", d.service);
    formData.set("service_label", d.service_label);
    formData.set("job_description", d.job_description);
    formData.set("property_type", d.property_type_label);
    formData.set("urgency", d.urgency_label);
    if (d.item_count) {
      formData.set("item_count", d.item_count);
    }
    if (d.affected_areas) {
      formData.set("affected_areas", d.affected_areas);
    }
    if (d.business_type) {
      formData.set("business_type", d.business_type);
    }
    formData.set(
      "address",
      [d.street_address, d.city, d.postcode].filter(Boolean).join(", ")
    );
    formData.set("postcode", d.postcode);
    formData.set("street_address", d.street_address);
    formData.set("city", d.city);
    formData.set("access_notes", d.access_notes || "");
    formData.set("preferred_date", d.preferred_date_display);
    formData.set("time_window", d.time_window_label);
    formData.set(
      "alternative_date",
      d.alternative_date ? d.alternative_date_display : ""
    );
    formData.set("name", d.name);
    formData.set("email", d.email);
    formData.set("phone", d.phone);
    formData.set("preferred_contact", d.preferred_contact_label);
    formData.set("additional_notes", d.additional_notes || "");
    formData.set("timezone", d.timezone || "Europe/London");
    formData.set("message", buildEmailBody(d));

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
          lastSubmitKey = submitKey;
          try {
            sessionStorage.setItem(
              "gg_last_booking_ref",
              d.booking_reference
            );
          } catch (err) {
            /* ignore */
          }
          showConfirmation(d);
          showToast("Your appointment request has been sent.", "success");
        } else {
          var errMsg =
            (result.data && result.data.message) ||
            "Something went wrong. Please try again or call us.";
          showToast(errMsg, "error");
        }
      })
      .catch(function () {
        showToast(
          "Could not send your request. Please try again or call us.",
          "error"
        );
      })
      .finally(function () {
        submitting = false;
        $submit.prop("disabled", false).text("Request Appointment");
      });
  }

  // Init
  $("#bookingReference").val(generateBookingReference());
  try {
    $("#bookingTimezone").val(
      Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/London"
    );
  } catch (e) {
    $("#bookingTimezone").val("Europe/London");
  }

  var minDate = todayISODate();
  $("#preferredDate").attr("min", minDate);
  $("#altDate").attr("min", minDate);

  function selectServiceCard($card) {
    if (!$card || !$card.length) {
      return;
    }
    $(".booking-service-card")
      .removeClass("is-selected")
      .attr("aria-pressed", "false");
    $card.addClass("is-selected").attr("aria-pressed", "true");
    $("#bookingService").val($card.attr("data-service") || "");
    $("#bookingServiceLabel").val($card.attr("data-label") || "");
    clearStepErrors(1);
    updateConditionalFields();
  }

  $wizard.on("click", ".booking-service-card", function () {
    selectServiceCard($(this));
  });

  $next.on("click", function () {
    if (!validateStep(currentStep)) {
      return;
    }
    if (currentStep < totalSteps) {
      setStep(currentStep + 1);
    }
  });

  $back.on("click", function () {
    if (currentStep > 1) {
      setStep(currentStep - 1);
    }
  });

  $form.on("submit", submitBooking);

  // Keyboard: Enter on non-textarea advances when valid
  $form.on("keydown", "input, select", function (e) {
    if (e.key === "Enter" && currentStep < totalSteps) {
      e.preventDefault();
      $next.trigger("click");
    }
  });

  setStep(1);

  // Preselect service from ?service=… or #service=… (after handlers are bound)
  try {
    var pre = null;
    var params = new URLSearchParams(window.location.search);
    pre = params.get("service");
    if (!pre && window.location.hash) {
      var hash = String(window.location.hash).replace(/^#/, "");
      if (hash.indexOf("service=") === 0) {
        pre = decodeURIComponent(hash.slice("service=".length));
      } else if (hash.indexOf("=") === -1 && hash.indexOf("&") === -1) {
        pre = decodeURIComponent(hash);
      }
    }
    if (pre) {
      var safe = String(pre).replace(/[^a-z0-9_]/gi, "");
      selectServiceCard(
        $('.booking-service-card[data-service="' + safe + '"]')
      );
    }
  } catch (e) {
    /* ignore */
  }
})(jQuery);
