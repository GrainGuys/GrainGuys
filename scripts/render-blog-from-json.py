#!/usr/bin/env python3
"""Render blog/*.html (+ patch blog.html cards) from cms/generated/articles.json."""

from __future__ import annotations

import html
from urllib.parse import quote
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SITE = "https://grainguys.co.uk"
ARTICLES_PATH = ROOT / "cms" / "generated" / "articles.json"
BLOG_DIR = ROOT / "blog"


def esc(text: str) -> str:
    return html.escape(str(text or ""), quote=True)


def format_date(iso: str) -> str:
    if not iso or len(iso) < 10:
        return ""
    y, m, d = iso[:10].split("-")
    months = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
    ]
    return f"{int(d)} {months[int(m) - 1]} {y}"


def toc_html(toc: list) -> str:
    if not toc:
        return ""
    items = "\n".join(
        f'                            <li><a href="#{esc(anchor)}">{esc(label)}</a></li>'
        for anchor, label in toc
    )
    return f"""                        <div class="post-toc wow fadeInUp">
                            <h2>On this page</h2>
                            <ol>
{items}
                            </ol>
                        </div>
"""


def related_html(article: dict, by_slug: dict) -> str:
    cards = []
    for slug in article.get("related") or []:
        rel = by_slug.get(slug)
        if not rel:
            continue
        img = rel.get("image") or "general-handyman-image"
        ext = rel.get("image_ext") or "png"
        cards.append(
            f"""                    <div class="col-lg-4 col-md-6">
                        <div class="post-item">
                            <div class="post-featured-image">
                                <a href="{esc(slug)}.html" data-cursor-text="View">
                                    <figure class="image-anime">
                                        <picture>
                                            <source type="image/webp" srcset="../images/{esc(img)}.webp">
                                            <img src="../images/{esc(img)}.{esc(ext)}" alt="{esc(rel.get('image_alt') or rel.get('title'))}" loading="lazy" decoding="async" width="800" height="675" style="max-width:100%;height:auto">
                                        </picture>
                                    </figure>
                                </a>
                            </div>
                            <div class="post-item-content">
                                <div class="post-card-meta">
                                    <span class="blog-category-badge">{esc(rel.get('category') or 'General')}</span>
                                    <span>{esc(rel.get('reading_time') or 6)} min read</span>
                                </div>
                                <h3><a href="{esc(slug)}.html">{esc(rel.get('title'))}</a></h3>
                            </div>
                        </div>
                    </div>"""
        )
    if not cards:
        return ""
    return f"""                        <div class="post-related">
                            <div class="section-title">
                                <h2 class="text-anime-style-2">Related <span>Articles</span></h2>
                            </div>
                            <div class="row">
{chr(10).join(cards)}
                            </div>
                        </div>
"""


def service_line(article: dict) -> str:
    service = article.get("service")
    if not service or len(service) < 2:
        return ""
    title, url = service[0], service[1]
    if not url.startswith("../") and not url.startswith("http"):
        url = f"../{url}"
    return f'                            <p><strong>Related service:</strong> <a href="{esc(url)}">{esc(title)}</a></p>\n'


def tags_html(article: dict) -> str:
    cat = (article.get("category") or "general").lower()
    links = " ".join(
        f'<a href="../blog.html?category={quote(cat)}">{esc(tag)}</a>'
        for tag in article.get("tags") or []
    )
    if not links:
        return ""
    return f"""                        <div class="post-tags wow fadeInUp">
                            <div class="tag-links">
                                Tags: {links}
                            </div>
                        </div>
"""


def render_article(article: dict, by_slug: dict) -> str:
    slug = article["slug"]
    title = article["title"]
    seo_title = article.get("seo_title") or title
    seo_description = article.get("seo_description") or article.get("excerpt") or ""
    img = article.get("image") or "general-handyman-image"
    ext = article.get("image_ext") or "png"
    published = article.get("published") or ""
    updated = article.get("updated") or published
    category = article.get("category") or "General"
    body = article.get("body") or ""
    # Rewrite root-relative service links inside body for /blog/ depth
    body = body.replace('href="service-', 'href="../service-')
    body = body.replace('href="projects.html"', 'href="../projects.html"')
    body = body.replace('href="testimonials.html"', 'href="../testimonials.html"')
    body = body.replace('href="contact.html"', 'href="../contact.html"')
    body = body.replace('href="booking.html"', 'href="../booking.html"')

    canonical = f"{SITE}/blog/{slug}.html"
    og_image = f"{SITE}/images/{img}.{ext}"

    return f"""<!DOCTYPE html>
<html lang="en-GB">
<head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="{esc(seo_description)}">
    <meta name="author" content="GrainGuys">
    <title>{esc(seo_title)}</title>
    <link rel="canonical" href="{esc(canonical)}">
    <meta property="og:type" content="article">
    <meta property="og:locale" content="en_GB">
    <meta property="og:site_name" content="GrainGuys">
    <meta property="og:title" content="{esc(seo_title)}">
    <meta property="og:description" content="{esc(seo_description)}">
    <meta property="og:url" content="{esc(canonical)}">
    <meta property="og:image" content="{esc(og_image)}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{esc(seo_title)}">
    <meta name="twitter:description" content="{esc(seo_description)}">
    <meta name="twitter:image" content="{esc(og_image)}">
    <link rel="shortcut icon" type="image/x-icon" href="../images/favicon.png">
    <link rel="preload" as="font" href="../fonts/inter-latin-400-normal.woff2" type="font/woff2" crossorigin>
    <link rel="preload" as="font" href="../fonts/inter-latin-700-normal.woff2" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="../css/fonts.css">
    <link href="../css/bootstrap.min.css" rel="stylesheet" media="screen">
    <link href="../css/slicknav.min.css" rel="stylesheet">
    <link href="../css/all.min.css" rel="stylesheet" media="screen">
    <link rel="stylesheet" href="../css/animate.css" media="print" onload="this.media='all'">
    <noscript><link rel="stylesheet" href="../css/animate.css"></noscript>
    <link rel="stylesheet" href="../css/mousecursor.css" media="print" onload="this.media='all'">
    <noscript><link rel="stylesheet" href="../css/mousecursor.css"></noscript>
    <link href="../css/custom.css" rel="stylesheet" media="screen">
    <meta property="article:published_time" content="{esc(published)}">
    <meta property="article:modified_time" content="{esc(updated)}">
    <meta property="article:section" content="{esc(category)}">
</head>
<body class="inner-page">
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <div class="preloader" aria-hidden="true">
        <div class="loading-container">
            <div class="loading"></div>
        </div>
    </div>
    <script>
    (function () {{
      function dismissPreloader() {{
        var el = document.querySelector(".preloader");
        if (!el || el.getAttribute("data-hidden")) return;
        el.setAttribute("data-hidden", "true");
        el.classList.add("preloader--done");
        setTimeout(function () {{
          if (el && el.parentNode) el.parentNode.removeChild(el);
        }}, 400);
      }}
      setTimeout(dismissPreloader, 1000);
      if (document.readyState === "complete") {{
        dismissPreloader();
      }} else {{
        window.addEventListener("load", dismissPreloader);
      }}
    }})();
    </script>
    <header class="main-header">
        <div class="header-sticky">
            <nav class="navbar navbar-expand-lg">
                <div class="container">
                    <a class="navbar-brand" href="../index.html">
                        <picture>
                            <source type="image/webp" srcset="../images/logo-on-dark.webp">
                            <img src="../images/logo.png" alt="GrainGuys logo" width="320" height="108" style="max-width:100%;height:auto">
                        </picture>
                    </a>
                    <div class="collapse navbar-collapse main-menu">
                        <div class="nav-menu-wrapper">
                            <ul class="navbar-nav ms-auto" id="menu">
                                <li class="nav-item"><a class="nav-link" href="../index.html">Home</a></li>
                                <li class="nav-item"><a class="nav-link" href="../about.html">About Us</a></li>
                                <li class="nav-item"><a class="nav-link" href="../services.html">Services</a></li>
                                <li class="nav-item"><a class="nav-link" href="../projects.html">Projects</a></li>
                                <li class="nav-item"><a class="nav-link" href="../blog.html" aria-current="page">Blog</a></li>
                                <li class="nav-item"><a class="nav-link" href="../faqs.html">FAQs</a></li>
                                <li class="nav-item"><a class="nav-link" href="../contact.html">Contact Us</a></li>
                                <li class="nav-item"><a class="nav-link" href="../booking.html">Book</a></li>
                            </ul>
                        </div>
                        <div class="header-btn">
                            <a href="../booking.html" class="btn-default btn-highlighted">Book an Appointment</a>
                        </div>
                    </div>
                    <div class="header-cta-mobile">
                        <a href="../booking.html" class="btn-default btn-highlighted">Book</a>
                    </div>
                    <div class="navbar-toggle"></div>
                </div>
            </nav>
            <div class="responsive-menu"></div>
        </div>
    </header>
    <main id="main-content">
    <div class="page-header">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="page-header-box">
                        <h1 class="text-anime-style-2" data-cursor="-opaque">{esc(title)}</h1>
                        <div class="post-article-meta">
                            <span class="blog-category-badge">{esc(category)}</span>
                            <span>By GrainGuys</span>
                            <span><time datetime="{esc(published)}">Published {esc(format_date(published))}</time></span>
                            <span><time datetime="{esc(updated)}">Updated {esc(format_date(updated))}</time></span>
                            <span>{esc(article.get('reading_time') or 6)} min read</span>
                        </div>
                        <nav aria-label="Breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="../index.html">home</a></li>
                                <li class="breadcrumb-item"><a href="../blog.html">blog</a></li>
                                <li class="breadcrumb-item active" aria-current="page">article</li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="page-single-post">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="post-image">
                        <figure class="image-anime reveal">
                            <picture>
                                <source type="image/webp" srcset="../images/{esc(img)}.webp">
                                <img src="../images/{esc(img)}.{esc(ext)}" alt="{esc(article.get('image_alt') or title)}" width="1200" height="600" style="max-width:100%;height:auto">
                            </picture>
                        </figure>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-lg-12">
                    <div class="post-content">
{toc_html(article.get('toc') or [])}                        <div class="post-entry">
{body}
{service_line(article)}                        </div>
{tags_html(article)}                        <div class="blog-cta-band wow fadeInUp">
                            <h2>Get a free quote</h2>
                            <p>Ready for help with this kind of job in Birmingham or the West Midlands? Contact GrainGuys today.</p>
                            <a href="../contact.html" class="btn-default btn-highlighted">Get a free quote</a>
                            <a href="tel:07709034572" class="btn-default">Call 07709 034572</a>
                            <a href="mailto:info@grainguys.co.uk" class="btn-default">Email us</a>
                        </div>
{related_html(article, by_slug)}                    </div>
                </div>
            </div>
        </div>
    </div>
    </main>
    <footer class="main-footer">
        <div class="container">
            <div class="row">
                <div class="col-lg-3 col-md-12">
                    <div class="about-footer">
                        <div class="footer-logo">
                            <picture>
                                <source type="image/webp" srcset="../images/logo-on-dark.webp">
                                <img src="../images/logo.png" alt="GrainGuys logo" loading="lazy" decoding="async" width="320" height="108" style="max-width:100%;height:auto">
                            </picture>
                        </div>
                        <div class="about-footer-content">
                            <p>Reliable. Professional. Hassle-free handyman solutions across Birmingham and the West Midlands.</p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-5">
                    <div class="footer-links">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="../index.html">Home</a></li>
                            <li><a href="../about.html">About Us</a></li>
                            <li><a href="../services.html">Our Services</a></li>
                            <li><a href="../projects.html">Latest Projects</a></li>
                            <li><a href="../blog.html">Blog</a></li>
                            <li><a href="../contact.html">Contact Us</a></li>
                        </ul>
                    </div>
                </div>
                <div class="col-lg-3 col-md-7">
                    <div class="footer-links">
                        <h3>Contact Us</h3>
                        <div class="footer-contact-item">
                            <div class="icon-box"><img src="../images/icon-mail.svg" alt="" loading="lazy" decoding="async"></div>
                            <div class="footer-contact-content"><p><a href="mailto:info@grainguys.co.uk">info@grainguys.co.uk</a></p></div>
                        </div>
                        <div class="footer-contact-item">
                            <div class="icon-box"><img src="../images/icon-phone.svg" alt="" loading="lazy" decoding="async"></div>
                            <div class="footer-contact-content"><p><a href="tel:07709034572">07709 034572</a></p></div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-12">
                    <div class="footer-links footer-newsletter-form">
                        <h3>Stay Connected</h3>
                        <p>Call or email for a free quote — we reply as soon as we can.</p>
                    </div>
                </div>
                <div class="col-lg-12">
                    <div class="footer-copyright">
                        <div class="footer-copyright-text"><p>Copyright © 2026 All Rights Reserved</p></div>
                    </div>
                </div>
            </div>
        </div>
    </footer>
    <script src="../js/jquery-3.7.1.min.js"></script>
    <script src="../js/bootstrap.min.js"></script>
    <script src="../js/jquery.slicknav.js"></script>
    <script src="../js/SmoothScroll.js" defer></script>
    <script src="../js/parallaxie.js" defer></script>
    <script src="../js/gsap.min.js" defer></script>
    <script src="../js/magiccursor.js" defer></script>
    <script src="../js/SplitText.js" defer></script>
    <script src="../js/ScrollTrigger.min.js" defer></script>
    <script src="../js/wow.min.js" defer></script>
    <script src="../js/function.js"></script>
</body>
</html>
"""


def card_html(article: dict) -> str:
    img = article.get("image") or "general-handyman-image"
    ext = article.get("image_ext") or "png"
    cat = (article.get("category") or "General").lower()
    return f"""                <div class="col-lg-4 col-md-6" data-blog-card data-category="{esc(cat)}" data-title="{esc(article['title'])}" data-excerpt="{esc(article.get('excerpt') or '')}" data-tags="{esc(' '.join(article.get('tags') or []))}">
                    <div class="post-item wow fadeInUp">
                        <div class="post-featured-image">
                            <a href="blog/{esc(article['slug'])}.html" data-cursor-text="View">
                                <figure class="image-anime">
                                    <picture>
                                        <source type="image/webp" srcset="images/{esc(img)}.webp">
                                        <img src="images/{esc(img)}.{esc(ext)}" alt="{esc(article.get('image_alt') or article['title'])}" loading="lazy" decoding="async" width="800" height="675" style="max-width:100%;height:auto">
                                    </picture>
                                </figure>
                            </a>
                        </div>
                        <div class="post-item-content">
                            <div class="post-card-meta">
                                <span class="blog-category-badge">{esc(article.get('category') or 'General')}</span>
                                <span><time datetime="{esc(article.get('published') or '')}">{esc(format_date(article.get('published') or ''))}</time></span>
                                <span>{esc(article.get('reading_time') or 6)} min read</span>
                            </div>
                            <h3><a href="blog/{esc(article['slug'])}.html">{esc(article['title'])}</a></h3>
                            <p>{esc(article.get('excerpt') or '')}</p>
                            <a href="blog/{esc(article['slug'])}.html" class="readmore-btn">Read More</a>
                        </div>
                    </div>
                </div>"""


def featured_html(article: dict) -> str:
    img = article.get("image") or "general-handyman-image"
    ext = article.get("image_ext") or "png"
    return f"""            <div class="blog-featured wow fadeInUp">
                <div class="blog-featured-card">
                    <div class="post-featured-image">
                        <a href="blog/{esc(article['slug'])}.html" data-cursor-text="View">
                            <figure class="image-anime">
                                <picture>
                                    <source type="image/webp" srcset="images/{esc(img)}.webp">
                                    <img src="images/{esc(img)}.{esc(ext)}" alt="{esc(article.get('image_alt') or article['title'])}" width="800" height="675" style="max-width:100%;height:auto">
                                </picture>
                            </figure>
                        </a>
                    </div>
                    <div>
                        <div class="blog-featured-meta">
                            <span class="blog-category-badge">Featured</span>
                            <span class="blog-category-badge">{esc(article.get('category') or 'General')}</span>
                            <span><time datetime="{esc(article.get('published') or '')}">{esc(format_date(article.get('published') or ''))}</time></span>
                            <span>{esc(article.get('reading_time') or 6)} min read</span>
                        </div>
                        <h2><a href="blog/{esc(article['slug'])}.html">{esc(article['title'])}</a></h2>
                        <p>{esc(article.get('excerpt') or '')}</p>
                        <a href="blog/{esc(article['slug'])}.html" class="btn-default">Read article</a>
                    </div>
                </div>
            </div>"""


def patch_listing(articles: list[dict]) -> None:
    listing = ROOT / "blog.html"
    text = listing.read_text(encoding="utf-8")
    featured = next((a for a in articles if a.get("featured")), articles[0])
    rest = [a for a in articles if a["slug"] != featured["slug"]]
    featured_block = featured_html(featured)
    cards = "\n".join(card_html(a) for a in rest)

    text2, n1 = re.subn(
        r'<div class="blog-featured wow fadeInUp">[\s\S]*?</div>\s*</div>\s*</div>\s*<div class="blog-toolbar',
        featured_block + "\n            <div class=\"blog-toolbar",
        text,
        count=1,
    )
    if n1:
        text = text2

    text2, n2 = re.subn(
        r'(<div class="row" id="blogPostGrid"[^>]*>)([\s\S]*?)(</div>\s*<div class="blog-load-more|</div>\s*</div>\s*</div>\s*</main>|</div>\s*<div id="blogLoadMoreWrap")',
        lambda m: m.group(1) + "\n" + cards + "\n            " + m.group(3),
        text,
        count=1,
    )
    if n2:
        text = text2
    else:
        # Fallback: replace between grid open and next sibling empty state close patterns
        text2, n3 = re.subn(
            r'(<div class="row" id="blogPostGrid"[^>]*>)([\s\S]*?)(\n\s*</div>\n\s*<div class="section-footer|\n\s*</div>\n\s*</div>\n\s*</div>\n\s*</main>)',
            lambda m: m.group(1) + "\n" + cards + m.group(3),
            text,
            count=1,
        )
        if n3:
            text = text2
        else:
            print("warning: could not patch blog.html grid; articles still written")

    listing.write_text(text, encoding="utf-8")
    print(f"patched blog.html (featured={n1}, grid={n2 or 'fallback'})")


def main() -> None:
    if not ARTICLES_PATH.exists():
        raise SystemExit(
            f"Missing {ARTICLES_PATH}. Run: node scripts/build-blog-from-sanity.mjs"
        )
    articles = json.loads(ARTICLES_PATH.read_text(encoding="utf-8"))
    if not articles:
        raise SystemExit("articles.json is empty")
    by_slug = {a["slug"]: a for a in articles}
    BLOG_DIR.mkdir(exist_ok=True)
    for article in articles:
        out = BLOG_DIR / f"{article['slug']}.html"
        out.write_text(render_article(article, by_slug), encoding="utf-8")
        print("wrote", out.relative_to(ROOT))
    # Remove article HTML files no longer in CMS (only under blog/)
    keep = {f"{a['slug']}.html" for a in articles}
    for path in BLOG_DIR.glob("*.html"):
        if path.name not in keep:
            path.unlink()
            print("removed", path.relative_to(ROOT))
    patch_listing(articles)


if __name__ == "__main__":
    main()
