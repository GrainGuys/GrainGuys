/**
 * Optional live overlay for the blog index when Sanity is configured.
 * If projectId is missing/placeholder, existing static HTML cards stay as-is.
 */
(function ($) {
  "use strict";

  var cfg = window.GRAINGUYS_CMS || {};
  var PLACEHOLDER = "YOUR_SANITY_PROJECT_ID";

  function configured() {
    return (
      cfg.provider === "sanity" &&
      cfg.projectId &&
      cfg.projectId !== PLACEHOLDER &&
      cfg.liveOverlay === true
    );
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDate(iso) {
    if (!iso) return "";
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function imageUrls(post) {
    if (post.coverUrl) {
      return { webp: post.coverUrl, fallback: post.coverUrl };
    }
    var key = post.imageKey || "general-handyman-image";
    var ext = post.imageExt || "png";
    return {
      webp: "images/" + key + ".webp",
      fallback: "images/" + key + "." + ext,
    };
  }

  function articleHref(slug) {
    return "blog/" + slug + ".html";
  }

  function cardHtml(post) {
    var imgs = imageUrls(post);
    var href = articleHref(post.slug);
    var category = post.category || "General";
    var title = post.title || "Untitled";
    var excerpt = post.excerpt || "";
    var tags = (post.tags || []).join(" ");
    var published = formatDate(post.publishedAt);
    var dt = (post.publishedAt || "").slice(0, 10);
    var read = post.readingTime ? post.readingTime + " min read" : "";

    return (
      '<div class="col-lg-4 col-md-6" data-blog-card data-category="' +
      escapeHtml(category.toLowerCase()) +
      '" data-title="' +
      escapeHtml(title) +
      '" data-excerpt="' +
      escapeHtml(excerpt) +
      '" data-tags="' +
      escapeHtml(tags) +
      '">' +
      '<div class="post-item">' +
      '<div class="post-featured-image">' +
      '<a href="' +
      escapeHtml(href) +
      '" data-cursor-text="View">' +
      '<figure class="image-anime">' +
      "<picture>" +
      '<source type="image/webp" srcset="' +
      escapeHtml(imgs.webp) +
      '">' +
      '<img src="' +
      escapeHtml(imgs.fallback) +
      '" alt="' +
      escapeHtml(post.imageAlt || title) +
      '" loading="lazy" decoding="async" width="800" height="675" style="max-width:100%;height:auto">' +
      "</picture>" +
      "</figure>" +
      "</a>" +
      "</div>" +
      '<div class="post-item-content">' +
      '<div class="post-card-meta">' +
      '<span class="blog-category-badge">' +
      escapeHtml(category) +
      "</span>" +
      (published
        ? "<span><time datetime=\"" + escapeHtml(dt) + "\">" + escapeHtml(published) + "</time></span>"
        : "") +
      (read ? "<span>" + escapeHtml(read) + "</span>" : "") +
      "</div>" +
      "<h3><a href=\"" +
      escapeHtml(href) +
      "\">" +
      escapeHtml(title) +
      "</a></h3>" +
      "<p>" +
      escapeHtml(excerpt) +
      "</p>" +
      '<a href="' +
      escapeHtml(href) +
      '" class="readmore-btn">Read More</a>' +
      "</div></div></div>"
    );
  }

  function featuredHtml(post) {
    var imgs = imageUrls(post);
    var href = articleHref(post.slug);
    var category = post.category || "General";
    var title = post.title || "Untitled";
    var excerpt = post.excerpt || "";
    var published = formatDate(post.publishedAt);
    var dt = (post.publishedAt || "").slice(0, 10);
    var read = post.readingTime ? post.readingTime + " min read" : "";

    return (
      '<div class="blog-featured-card">' +
      '<div class="post-featured-image">' +
      '<a href="' +
      escapeHtml(href) +
      '" data-cursor-text="View">' +
      '<figure class="image-anime">' +
      "<picture>" +
      '<source type="image/webp" srcset="' +
      escapeHtml(imgs.webp) +
      '">' +
      '<img src="' +
      escapeHtml(imgs.fallback) +
      '" alt="' +
      escapeHtml(post.imageAlt || title) +
      '" width="800" height="675" style="max-width:100%;height:auto">' +
      "</picture></figure></a></div>" +
      "<div>" +
      '<div class="blog-featured-meta">' +
      '<span class="blog-category-badge">Featured</span>' +
      '<span class="blog-category-badge">' +
      escapeHtml(category) +
      "</span>" +
      (published
        ? "<span><time datetime=\"" + escapeHtml(dt) + "\">" + escapeHtml(published) + "</time></span>"
        : "") +
      (read ? "<span>" + escapeHtml(read) + "</span>" : "") +
      "</div>" +
      "<h2><a href=\"" +
      escapeHtml(href) +
      "\">" +
      escapeHtml(title) +
      "</a></h2>" +
      "<p>" +
      escapeHtml(excerpt) +
      "</p>" +
      '<a href="' +
      escapeHtml(href) +
      '" class="btn-default">Read article</a>' +
      "</div></div>"
    );
  }

  function sanityQueryUrl(query) {
    var base =
      "https://" +
      cfg.projectId +
      ".api.sanity.io/v" +
      (cfg.apiVersion || "2025-01-01") +
      "/data/query/" +
      (cfg.dataset || "production");
    return base + "?query=" + encodeURIComponent(query);
  }

  function normalizePost(raw) {
    return {
      title: raw.title,
      slug: raw.slug,
      excerpt: raw.excerpt,
      category: raw.category,
      tags: raw.tags || [],
      imageKey: raw.imageKey,
      imageExt: raw.imageExt || "png",
      imageAlt: raw.imageAlt,
      coverUrl: raw.coverUrl || null,
      publishedAt: raw.publishedAt,
      readingTime: raw.readingTime,
      featured: !!raw.featured,
    };
  }

  function fetchPosts() {
    var query =
      '*[_type == "blogPost"] | order(publishedAt desc) {' +
      "title," +
      '"slug": slug.current,' +
      "excerpt, category, tags, imageKey, imageExt, imageAlt," +
      "publishedAt, readingTime, featured," +
      '"coverUrl": coverImage.asset->url' +
      "}";

    return fetch(sanityQueryUrl(query), {
      credentials: "omit",
      headers: { Accept: "application/json" },
    }).then(function (res) {
      if (!res.ok) throw new Error("Sanity query failed: " + res.status);
      return res.json();
    });
  }

  function applyPosts(posts) {
    var $grid = $("#blogPostGrid");
    var $featured = $(".blog-featured");
    if (!$grid.length || !posts.length) return;

    var featured =
      posts.find(function (p) {
        return p.featured;
      }) || posts[0];
    var rest = posts.filter(function (p) {
      return p.slug !== featured.slug;
    });

    if ($featured.length) {
      $featured.html(featuredHtml(featured));
    }

    $grid.html(rest.map(cardHtml).join(""));
    // Re-init filters/search against new cards
    if (typeof window.grainguysInitBlogListing === "function") {
      window.grainguysInitBlogListing();
    }
  }

  $(function () {
    if (!$("#blogPostGrid").length || !configured()) return;

    $("body").attr("data-cms", "sanity-live");
    fetchPosts()
      .then(function (payload) {
        var rows = (payload && payload.result) || [];
        applyPosts(rows.map(normalizePost));
      })
      .catch(function () {
        // Keep static markup on failure
        $("body").attr("data-cms", "sanity-fallback");
      });
  });
})(jQuery);
