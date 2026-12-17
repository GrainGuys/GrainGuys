(function ($) {
  "use strict";

  var listingBound = false;

  function initBlogListing() {
    var $grid = $("#blogPostGrid");
    if (!$grid.length) return;

    // Allow re-init after CMS replaces cards
    $grid.off(".ggBlog");
    $(".blog-category-filters").off(".ggBlog");
    $("#blogSearch").off(".ggBlog");
    $("#blogLoadMore").off(".ggBlog");

    var $cards = $grid.find("[data-blog-card]");
    var $empty = $("#blogEmptyState");
    var $loadMoreBtn = $("#blogLoadMore");
    var $loadMoreWrap = $("#blogLoadMoreWrap");
    var $search = $("#blogSearch");
    var $filters = $(".blog-category-filters [data-category]");
    var pageSize = parseInt($grid.data("page-size"), 10) || 6;
    var activeCategory = "all";
    var query = "";
    var visibleLimit = pageSize;

    function normalize(value) {
      return String(value || "")
        .toLowerCase()
        .replace(/\s+/g, " ")
        .trim();
    }

    function matches($card) {
      var category = normalize($card.data("category"));
      var haystack = normalize(
        [
          $card.data("title"),
          $card.data("excerpt"),
          $card.data("tags"),
          category,
        ].join(" ")
      );
      var categoryOk = activeCategory === "all" || category === activeCategory;
      var queryOk = !query || haystack.indexOf(query) !== -1;
      return categoryOk && queryOk;
    }

    function render() {
      $cards = $grid.find("[data-blog-card]");
      var matched = [];
      $cards.each(function () {
        var $card = $(this);
        if (matches($card)) {
          matched.push($card);
        } else {
          $card.addClass("d-none");
        }
      });

      matched.forEach(function ($card, index) {
        if (index < visibleLimit) {
          $card.removeClass("d-none");
        } else {
          $card.addClass("d-none");
        }
      });

      if ($empty.length) {
        $empty.toggleClass("is-visible", matched.length === 0);
      }

      if ($loadMoreWrap.length) {
        $loadMoreWrap.toggleClass("is-hidden", matched.length <= visibleLimit);
      }
    }

    $filters.on("click.ggBlog", function () {
      var $btn = $(this);
      activeCategory = normalize($btn.data("category")) || "all";
      visibleLimit = pageSize;
      $filters.removeClass("is-active").attr("aria-pressed", "false");
      $btn.addClass("is-active").attr("aria-pressed", "true");
      render();
    });

    if ($search.length) {
      $search.on("input.ggBlog", function () {
        query = normalize($search.val());
        visibleLimit = pageSize;
        render();
      });
    }

    if ($loadMoreBtn.length) {
      $loadMoreBtn.on("click.ggBlog", function () {
        visibleLimit += pageSize;
        render();
      });
    }

    if (!listingBound) {
      var params = new URLSearchParams(window.location.search);
      var initialCategory = normalize(params.get("category"));
      listingBound = true;
      if (initialCategory) {
        var $match = $filters.filter(function () {
          return normalize($(this).data("category")) === initialCategory;
        });
        if ($match.length) {
          $match.trigger("click");
          return;
        }
      }
    }

    render();
  }

  window.grainguysInitBlogListing = initBlogListing;

  $(function () {
    initBlogListing();
  });
})(jQuery);
