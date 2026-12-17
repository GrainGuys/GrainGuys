#!/usr/bin/env python3
"""One-shot helper to scaffold GrainGuys blog HTML. Not used by GitHub Pages deploy."""

from __future__ import annotations

import json
from urllib.parse import quote
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SITE = "https://grainguys.co.uk"

ARTICLES = [
    {
        "slug": "how-to-choose-a-reliable-handyman-birmingham",
        "title": "How to Choose a Reliable Handyman in Birmingham",
        "seo_title": "Reliable Handyman Birmingham | How to Choose | GrainGuys",
        "seo_description": "Practical tips for hiring a reliable handyman in Birmingham and the West Midlands — what to ask, how quotes work, and when to book GrainGuys.",
        "excerpt": "Looking for a handyman in Birmingham you can trust? Use this checklist to compare quotes, communication, and workmanship before you book.",
        "category": "Handyman Tips",
        "tags": ["handyman Birmingham", "West Midlands", "hiring tips"],
        "image": "general-handyman-image",
        "image_ext": "png",
        "image_alt": "GrainGuys handyman tools and workmanship for home jobs in Birmingham",
        "published": "2026-03-10",
        "updated": "2026-03-10",
        "reading_time": 7,
        "featured": True,
        "service": ("General Handyman Services", "../service-general-handyman.html"),
        "related": [
            "interior-painting-checklist-birmingham-homes",
            "flat-pack-furniture-assembly-diy-or-professional",
            "kitchen-fitting-preparation-checklist-birmingham",
        ],
        "toc": [
            ("what-reliable-looks-like", "What “reliable” really looks like"),
            ("questions-to-ask", "Questions worth asking before you book"),
            ("quotes-and-scope", "Quotes, scope and materials"),
            ("local-signals", "Local signals that build confidence"),
            ("when-to-call", "When to call GrainGuys"),
        ],
        "body": """
<p>Finding a <strong>reliable handyman in Birmingham</strong> should not feel like a gamble. Whether you need a one-off repair, furniture assembly, or a multi-room refresh across the West Midlands, the difference between a smooth job and a stressful one usually comes down to communication, clarity, and craftsmanship.</p>
<p>This guide walks through what to look for before you hire — so you can book with confidence and get the job finished properly.</p>

<h2 id="what-reliable-looks-like">What “reliable” really looks like</h2>
<p>Reliability is more than turning up once. For homeowners in Birmingham and surrounding areas, it usually means:</p>
<ul>
<li>Clear replies to calls, texts or emails</li>
<li>Arriving in the agreed window</li>
<li>Explaining the work before tools come out</li>
<li>Protecting floors and furniture where needed</li>
<li>Tidying up and walking you through the finish</li>
</ul>
<p>If someone struggles to confirm availability or avoid answering basic questions about your job, treat that as an early warning — not a quirk of being “busy”.</p>

<h2 id="questions-to-ask">Questions worth asking before you book</h2>
<p>A short conversation saves misunderstandings later. Useful questions include:</p>
<ol>
<li>Have you done this type of work recently?</li>
<li>What is included in the quote (labour, fixings, disposal)?</li>
<li>Do I need to supply materials, or can you?</li>
<li>How long should the visit take?</li>
<li>What happens if something unexpected appears mid-job?</li>
</ol>
<p>Honest answers beat perfect ones. A good tradesperson will tell you when a job needs a specialist (for example certain electrical or gas work) rather than stretching beyond a safe scope.</p>

<h2 id="quotes-and-scope">Quotes, scope and materials</h2>
<p>GrainGuys provides <strong>free quotes</strong>. Photos of the area, approximate measurements, and a note about access (parking, flats, busy family homes) help a quote stay accurate.</p>
<p>Be wary of ultra-vague prices with no scope attached. A fair quote should make clear what is being done. If materials are separate, ask for a rough range so you are not surprised on the day.</p>
<p>For odd jobs and multi-task visits, it often makes sense to group work — for example hanging shelves, adjusting doors and assembling a unit in one appointment. See our <a href="../service-general-handyman.html">general handyman services</a> for the kinds of everyday jobs we cover.</p>

<h2 id="local-signals">Local signals that build confidence</h2>
<p>Public reviews and platforms such as Checkatrade can help you compare experiences, but read the detail: punctuality, cleanliness and communication matter as much as the finished photo.</p>
<p>Local familiarity helps too. Working around Birmingham, the West Midlands and surrounding areas (including B42) means understanding typical housing stock — terraces, semis, newer builds — and the snags that come with them.</p>
<p>You can also skim real project examples in our <a href="../projects.html">projects gallery</a> and homeowner feedback on the <a href="../testimonials.html">testimonials page</a>.</p>

<h2 id="when-to-call">When to call GrainGuys</h2>
<p>If you want straightforward advice and a clear next step, get in touch. Describe the job, share photos if you can, and we will confirm whether we are the right fit.</p>
<blockquote>
<p>Call or text <a href="tel:07709034572">07709 034572</a>, email <a href="mailto:info@grainguys.co.uk">info@grainguys.co.uk</a>, or use the contact form for a free quote.</p>
</blockquote>
<p>Ready to book? <a href="../contact.html">Get a free quote</a> and tell us what you need doing in Birmingham or the wider West Midlands.</p>
""",
    },
    {
        "slug": "interior-painting-checklist-birmingham-homes",
        "title": "Interior Painting Checklist for Birmingham Homes",
        "seo_title": "Interior Painting Checklist Birmingham | GrainGuys",
        "seo_description": "Prepare your Birmingham home for interior painting: room checklist, prep tips, and when to hire painting and decorating help in the West Midlands.",
        "excerpt": "A practical prep checklist for interior painting in Birmingham homes — from clearing the room to knowing when professional decorating is worth it.",
        "category": "Painting & Decorating",
        "tags": ["painting Birmingham", "decorating", "interior painting"],
        "image": "painting-decorating-image",
        "image_ext": "png",
        "image_alt": "Interior painting and decorating finish for a Birmingham home",
        "published": "2026-03-08",
        "updated": "2026-03-08",
        "reading_time": 8,
        "featured": False,
        "service": ("Painting & Decorating", "../service-painting-decorating.html"),
        "related": [
            "how-to-choose-a-reliable-handyman-birmingham",
            "slatted-media-walls-and-panelling-west-midlands",
            "kitchen-fitting-preparation-checklist-birmingham",
        ],
        "toc": [
            ("before-you-paint", "Before anyone opens a tin"),
            ("room-prep", "Room preparation checklist"),
            ("order-of-work", "A sensible order of work"),
            ("diy-or-pro", "DIY or professional decorating?"),
            ("next-step", "Book painting in Birmingham"),
        ],
        "body": """
<p>Fresh paint transforms a room — but only when the preparation matches the finish you want. If you are planning <strong>painting and decorating in Birmingham</strong> or elsewhere in the West Midlands, this checklist helps you avoid the usual delays and patchy results.</p>

<h2 id="before-you-paint">Before anyone opens a tin</h2>
<p>Decide the outcome first: brighter lounge, calmer bedroom, or a full refresh before selling. Note which surfaces are included — ceilings, walls, woodwork, radiators — and whether feature wallpaper or panelling stays.</p>
<p>Choose colours with the room’s light in mind. North-facing Birmingham rooms can look cooler; sample pots on more than one wall reduce regret.</p>

<h2 id="room-prep">Room preparation checklist</h2>
<ul>
<li>Clear or group furniture in the centre and cover it</li>
<li>Remove wall art, curtains and switch plates where safe to do so</li>
<li>Fill holes and cracks; sand proud filler flush</li>
<li>Wash greasy kitchen or hallway marks</li>
<li>Mask edges, sockets and floors you want protected</li>
<li>Confirm parking and access for the day</li>
</ul>
<p>Good prep is half the job. Skipping it is why DIY weekends overrun and professional painters still protect time for making good.</p>

<h2 id="order-of-work">A sensible order of work</h2>
<p>Most interiors run ceiling → walls → woodwork (or woodwork carefully interleaved once walls are dry enough). Cutting in edges neatly around skirting, architraves and radiators is what makes a room look “done” rather than “mostly painted”.</p>
<p>For a real-world lounge refresh, see our <a href="../project-lounge-repainting-refresh.html">lounge repainting project</a>. Hallways and stairs often need extra care with traffic and panelling — explore the <a href="../project-hallway-panelling-decorating.html">hallway panelling and decorating project</a>.</p>

<h2 id="diy-or-pro">DIY or professional decorating?</h2>
<p>DIY works well for a single small room when you have time, ladders and patience. Hire help when:</p>
<ul>
<li>Ceilings are high or stairwells are awkward</li>
<li>Surfaces need serious making-good</li>
<li>You need the home liveable again quickly</li>
<li>You want consistent cutting-in across many rooms</li>
</ul>
<p>GrainGuys offers careful <a href="../service-painting-decorating.html">interior painting and decorating</a> with tidy workmanship across Birmingham and the West Midlands.</p>

<h2 id="next-step">Book painting in Birmingham</h2>
<p>Share room photos, approximate sizes and whether woodwork is included. We will come back with a clear free quote.</p>
<p><a href="../contact.html">Get a free quote</a> · Call <a href="tel:07709034572">07709 034572</a> · <a href="mailto:info@grainguys.co.uk">info@grainguys.co.uk</a></p>
""",
    },
    {
        "slug": "flat-pack-furniture-assembly-diy-or-professional",
        "title": "Flat-Pack Furniture Assembly: DIY or Professional?",
        "seo_title": "Furniture Assembly Birmingham | DIY or Pro | GrainGuys",
        "seo_description": "Should you assemble flat-pack furniture yourself or hire help in Birmingham? Compare time, tools and finish — plus wardrobe assembly tips for the West Midlands.",
        "excerpt": "Weigh up DIY flat-pack assembly versus hiring a professional in Birmingham — especially for wardrobes, PAX units and multi-piece rooms.",
        "category": "Furniture Assembly",
        "tags": ["furniture assembly", "flat-pack", "wardrobes"],
        "image": "furniture-assembly-image",
        "image_ext": "png",
        "image_alt": "Professional flat-pack furniture assembly in a Birmingham home",
        "published": "2026-03-05",
        "updated": "2026-03-05",
        "reading_time": 6,
        "featured": False,
        "service": ("Furniture Assembly", "../service-furniture-assembly.html"),
        "related": [
            "how-to-choose-a-reliable-handyman-birmingham",
            "kitchen-fitting-preparation-checklist-birmingham",
            "interior-painting-checklist-birmingham-homes",
        ],
        "toc": [
            ("hidden-cost", "The hidden cost of “free” assembly"),
            ("diy-wins", "When DIY still makes sense"),
            ("hire-help", "When hiring help is smarter"),
            ("wardrobes", "Wardrobes and built-up units"),
            ("book-assembly", "Book assembly in the West Midlands"),
        ],
        "body": """
<p>Flat-pack furniture promises value — until an evening disappears into missing dowels and a wobbly wardrobe. Homeowners searching for <strong>furniture assembly in Birmingham</strong> often want a simple answer: do it yourself, or book someone who builds these units every week?</p>

<h2 id="hidden-cost">The hidden cost of “free” assembly</h2>
<p>DIY is only free if your time and tools are free. Large wardrobes, desk systems and storage walls need space, a clear floor, and often two pairs of hands. Mistakes — wrong-side panels, over-tight cams, out-of-square carcasses — are frustrating and sometimes irreversible.</p>

<h2 id="diy-wins">When DIY still makes sense</h2>
<p>Smaller items (bedside tables, simple shelves, a single chest) are realistic weekend jobs if instructions are complete and you own basic tools. Keep fixings sorted, build on a soft blanket, and check for square before you tighten everything fully.</p>

<h2 id="hire-help">When hiring help is smarter</h2>
<ul>
<li>Floor-to-ceiling wardrobes or multi-bay systems</li>
<li>Wall fixing that must hit suitable substrate</li>
<li>Tight rooms where panels barely fit through the door</li>
<li>You need packaging removed and the room left tidy</li>
<li>Delivery landed mid-week and you cannot lose evenings</li>
</ul>
<p>Professional <a href="../service-furniture-assembly.html">furniture assembly</a> is about a square, secure result — not rushing the manual.</p>

<h2 id="wardrobes">Wardrobes and built-up units</h2>
<p>Wardrobes dominate assembly call-outs across the West Midlands. Levelling on uneven floors, aligning sliding doors, and anchoring safely all matter. See examples: <a href="../project-wardrobe-assembly.html">wardrobe assembly</a> and <a href="../project-fitted-wardrobe-assembly.html">fitted wardrobe assembly</a>.</p>

<h2 id="book-assembly">Book assembly in the West Midlands</h2>
<p>Tell us the brand/range if you know it, how many units, which floor, and whether wall fixing is required. Free quotes are available.</p>
<p><a href="../contact.html">Get a free quote</a> · <a href="tel:07709034572">07709 034572</a> · <a href="mailto:info@grainguys.co.uk">info@grainguys.co.uk</a></p>
""",
    },
    {
        "slug": "kitchen-fitting-preparation-checklist-birmingham",
        "title": "Kitchen Fitting Preparation Checklist for Birmingham Homes",
        "seo_title": "Kitchen Fitting Checklist Birmingham | GrainGuys",
        "seo_description": "Prepare for kitchen fitting in Birmingham: units, worktops, services and clear access. A West Midlands checklist before your kitchen fitter arrives.",
        "excerpt": "Get your kitchen install day ready with this Birmingham-focused checklist covering units, worktops, access and decisions to make before fitting starts.",
        "category": "Kitchen Fitting",
        "tags": ["kitchen fitting", "kitchen fitter Birmingham", "worktops"],
        "image": "kitchen-fitting-image",
        "image_ext": "png",
        "image_alt": "Kitchen units and worktops prepared for fitting in Birmingham",
        "published": "2026-03-01",
        "updated": "2026-03-01",
        "reading_time": 8,
        "featured": False,
        "service": ("Kitchen Fitting", "../service-kitchen-fitting.html"),
        "related": [
            "how-to-choose-a-reliable-handyman-birmingham",
            "flat-pack-furniture-assembly-diy-or-professional",
            "slatted-media-walls-and-panelling-west-midlands",
        ],
        "toc": [
            ("decisions-first", "Decisions to lock in early"),
            ("site-ready", "Make the kitchen site ready"),
            ("services", "Services and other trades"),
            ("fit-day", "What fit day usually involves"),
            ("examples", "Recent kitchen projects"),
        ],
        "body": """
<p>A smooth kitchen install starts days before the first cabinet goes in. If you are arranging <strong>kitchen fitting in Birmingham</strong> or nearby in the West Midlands, use this checklist to reduce delays and last-minute redesigns.</p>

<h2 id="decisions-first">Decisions to lock in early</h2>
<ul>
<li>Final unit layout and handle choices</li>
<li>Worktop material and joint positions</li>
<li>Sink, tap and appliance specifications</li>
<li>Plinth, cornice and end-panel finishes</li>
<li>Who is supplying what (you vs fitter vs retailer)</li>
</ul>
<p>Changing a sink or hob mid-fit is how schedules slip. Confirm deliveries will arrive before the booked start where possible.</p>

<h2 id="site-ready">Make the kitchen site ready</h2>
<p>Clear the room as far as practical. Protect adjacent floors if you are keeping them. Ensure parking for unloading long units. In flats or terraces, measure stair turns before large carcasses arrive.</p>
<p>Old kitchens should be safely disconnected by the appropriate person before removal day. Never assume a fitter will handle gas or complex electrical alterations outside an agreed scope.</p>

<h2 id="services">Services and other trades</h2>
<p>Kitchen fitting sits alongside plumbing, electrics and sometimes tiling or flooring. Sequence matters: discuss whether tiling happens before or after units, and when appliances go live. GrainGuys focuses on precise cabinet and worktop fitting — see <a href="../service-kitchen-fitting.html">kitchen fitting services</a> — and will be clear about what sits with other trades.</p>

<h2 id="fit-day">What fit day usually involves</h2>
<p>Expect marking out, levelling base units, securing wall units correctly, scribing fillers, and fitting worktops carefully. Good fitters check doors and drawers for even gaps before they leave.</p>

<h2 id="examples">Recent kitchen projects</h2>
<p>Browse real finishes: <a href="../project-kitchen-fitting.html">kitchen fitting &amp; worktop install</a>, <a href="../project-cream-shaker-kitchen-fitting.html">cream shaker kitchen</a>, and <a href="../project-white-kitchen-refit.html">white kitchen refit</a>.</p>
<p>When you are ready, <a href="../contact.html">get a free quote</a> — call <a href="tel:07709034572">07709 034572</a> or email <a href="mailto:info@grainguys.co.uk">info@grainguys.co.uk</a>.</p>
""",
    },
    {
        "slug": "slatted-media-walls-and-panelling-west-midlands",
        "title": "Slatted Media Walls & Panelling in the West Midlands",
        "seo_title": "Media Wall & Panelling Birmingham | GrainGuys",
        "seo_description": "Design ideas for slatted media walls and feature panelling in Birmingham and the West Midlands — storage, lighting and custom woodwork tips.",
        "excerpt": "Explore slatted media walls and feature panelling for West Midlands living rooms — design options, storage ideas and when custom woodwork pays off.",
        "category": "Custom Woodwork",
        "tags": ["media wall", "slatted panelling", "custom woodwork"],
        "image": "custom-woodwork-image",
        "image_ext": "png",
        "image_alt": "Custom slatted wood panelling and media wall carpentry",
        "published": "2026-02-24",
        "updated": "2026-02-24",
        "reading_time": 7,
        "featured": False,
        "service": ("Custom Woodwork", "../service-custom-woodwork.html"),
        "related": [
            "interior-painting-checklist-birmingham-homes",
            "kitchen-fitting-preparation-checklist-birmingham",
            "how-to-choose-a-reliable-handyman-birmingham",
        ],
        "toc": [
            ("why-popular", "Why media walls are popular locally"),
            ("design-choices", "Design choices that change the look"),
            ("storage-light", "Storage, cables and lighting"),
            ("project-ideas", "Project ideas to steal"),
            ("commission", "Commission custom woodwork"),
        ],
        "body": """
<p>A well-built media wall can tidy cables, frame the TV and give a living room a deliberate focal point. Across Birmingham and the West Midlands, homeowners increasingly ask for <strong>slatted panelling</strong>, alcove shelving and fireplace-media combinations — work that sits firmly in custom carpentry rather than a quick DIY weekend.</p>

<h2 id="why-popular">Why media walls are popular locally</h2>
<p>Many local lounges have chimney breasts and alcoves that suit built-in storage. Slatted timber adds texture without needing heavy decoration, and it pairs well with painted walls or a simple colour refresh.</p>

<h2 id="design-choices">Design choices that change the look</h2>
<ul>
<li>Vertical vs horizontal slats</li>
<li>Timber tone versus painted finish</li>
<li>Full-width wall vs chimney-breast only</li>
<li>Open shelves, closed cupboards, or both</li>
<li>Whether a fireplace or electric fire is integrated</li>
</ul>
<p>Bring reference photos, but stay open to what your room proportions allow. A design that fits a showroom may need adjusting for your ceiling height and socket positions.</p>

<h2 id="storage-light">Storage, cables and lighting</h2>
<p>Plan device storage, router ventilation and cable routes before build day. LED backlighting or shelf lighting can elevate the finish — coordinate electrical work with a qualified electrician where required.</p>
<p>GrainGuys builds these features as part of our <a href="../service-custom-woodwork.html">custom woodwork</a> service, alongside alcove shelving and other built-ins.</p>

<h2 id="project-ideas">Project ideas to steal</h2>
<p>Explore recent carpentry: <a href="../project-slatted-media-wall-feature.html">slatted media wall feature</a>, <a href="../project-illuminated-media-wall.html">illuminated media wall</a>, <a href="../project-slatted-fireplace-media-wall.html">fireplace media wall</a>, <a href="../project-media-wall-storage.html">media wall storage</a>, and <a href="../project-alcove-storage-shelving.html">alcove storage shelving</a>.</p>

<h2 id="commission">Commission custom woodwork</h2>
<p>Share rough measurements and inspiration images. We will advise on what is practical and provide a free quote for work across Birmingham, the West Midlands and surrounding areas.</p>
<p><a href="../contact.html">Get a free quote</a> · <a href="tel:07709034572">07709 034572</a> · <a href="mailto:info@grainguys.co.uk">info@grainguys.co.uk</a></p>
""",
    },
]


def esc(text: str) -> str:
    return (
        text.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
    )


def article_by_slug(slug: str) -> dict:
    for article in ARTICLES:
        if article["slug"] == slug:
            return article
    raise KeyError(slug)


def head_block(
    *,
    title: str,
    description: str,
    canonical: str,
    og_type: str,
    image: str,
    prefix: str,
    extra_css: str = "",
) -> str:
    return f"""    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="{esc(description)}">
    <meta name="author" content="GrainGuys">
    <title>{esc(title)}</title>
    <link rel="canonical" href="{canonical}">
    <meta property="og:type" content="{og_type}">
    <meta property="og:locale" content="en_GB">
    <meta property="og:site_name" content="GrainGuys">
    <meta property="og:title" content="{esc(title)}">
    <meta property="og:description" content="{esc(description)}">
    <meta property="og:url" content="{canonical}">
    <meta property="og:image" content="{image}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="{esc(title)}">
    <meta name="twitter:description" content="{esc(description)}">
    <meta name="twitter:image" content="{image}">
    <link rel="shortcut icon" type="image/x-icon" href="{prefix}images/favicon.png">
    <link rel="preload" as="font" href="{prefix}fonts/inter-latin-400-normal.woff2" type="font/woff2" crossorigin>
    <link rel="preload" as="font" href="{prefix}fonts/inter-latin-700-normal.woff2" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="{prefix}css/fonts.css">
    <link href="{prefix}css/bootstrap.min.css" rel="stylesheet" media="screen">
    <link href="{prefix}css/slicknav.min.css" rel="stylesheet">
    <link href="{prefix}css/all.min.css" rel="stylesheet" media="screen">
    <link rel="stylesheet" href="{prefix}css/animate.css" media="print" onload="this.media='all'">
    <noscript><link rel="stylesheet" href="{prefix}css/animate.css"></noscript>
    <link rel="stylesheet" href="{prefix}css/mousecursor.css" media="print" onload="this.media='all'">
    <noscript><link rel="stylesheet" href="{prefix}css/mousecursor.css"></noscript>
    <link href="{prefix}css/custom.css" rel="stylesheet" media="screen">
{extra_css}"""


def preloader() -> str:
    return """    <div class="preloader" aria-hidden="true">
        <div class="loading-container">
            <div class="loading"></div>
        </div>
    </div>
    <script>
    (function () {
      function dismissPreloader() {
        var el = document.querySelector(".preloader");
        if (!el || el.getAttribute("data-hidden")) return;
        el.setAttribute("data-hidden", "true");
        el.classList.add("preloader--done");
        setTimeout(function () {
          if (el && el.parentNode) el.parentNode.removeChild(el);
        }, 400);
      }
      setTimeout(dismissPreloader, 1000);
      if (document.readyState === "complete") {
        dismissPreloader();
      } else {
        window.addEventListener("load", dismissPreloader);
      }
    })();
    </script>"""


def header_nav(prefix: str) -> str:
    # Match homepage header markup/comments so blog shares the same nav chrome.
    # Blog pages omit body.inner-page so the header overlays .page-header like .hero.
    return f"""    <!-- Header Start -->
    <header class="main-header">
        <div class="header-sticky">
            <nav class="navbar navbar-expand-lg">
                <div class="container">
                    <!-- Logo Start -->
                    <a class="navbar-brand" href="{prefix}index.html">
                        <picture>
                                <source type="image/webp" srcset="{prefix}images/logo-on-dark.webp">
                                <img src="{prefix}images/logo-on-dark.png" alt="GrainGuys logo" width="320" height="108" style="max-width:100%;height:auto">
                            </picture>
                    </a>
                    <!-- Logo End -->
                    <!-- Main Menu Start -->
                    <div class="collapse navbar-collapse main-menu">
                        <div class="nav-menu-wrapper">
                            <ul class="navbar-nav ms-auto" id="menu">
                                <li class="nav-item"><a class="nav-link" href="{prefix}index.html">Home</a></li>
                                <li class="nav-item"><a class="nav-link" href="{prefix}about.html">About Us</a></li>
                                <li class="nav-item"><a class="nav-link" href="{prefix}services.html">Services</a></li>
                                <li class="nav-item"><a class="nav-link" href="{prefix}projects.html">Projects</a></li>
                                <li class="nav-item"><a class="nav-link" href="{prefix}blog.html">Blog</a></li>
                                <li class="nav-item"><a class="nav-link" href="{prefix}faqs.html">FAQs</a></li>
                                <li class="nav-item"><a class="nav-link" href="{prefix}contact.html">Contact Us</a></li>
                            </ul>
                        </div>
                        <!-- Header Btn Start -->
                        <div class="header-btn">
                            <a href="{prefix}contact.html" class="btn-default btn-highlighted">Contact Form</a>
                        </div>
                        <!-- Header Btn End -->
                    </div>
                    <!-- Main Menu End -->
                    <div class="navbar-toggle"></div>
                </div>
            </nav>
            <div class="responsive-menu"></div>
        </div>
    </header>
    <!-- Header End -->"""


def footer_block(prefix: str) -> str:
    return f"""    <footer class="main-footer">
        <div class="container">
            <div class="row">
                <div class="col-lg-3 col-md-12">
                    <div class="about-footer">
                        <div class="footer-logo">
                            <picture>
                                <source type="image/webp" srcset="{prefix}images/logo-on-dark.webp">
                                <img src="{prefix}images/logo-on-dark.png" alt="" loading="lazy" decoding="async" width="320" height="108" style="max-width:100%;height:auto">
                            </picture>
                        </div>
                        <div class="about-footer-content">
                            <p>Reliable. Professional. Hassle-free handyman solutions. From start to finish, we are here to make every job seamless.</p>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-5">
                    <div class="footer-links">
                        <h3>Quick Links</h3>
                        <ul>
                            <li><a href="{prefix}index.html">Home</a></li>
                            <li><a href="{prefix}about.html">About Us</a></li>
                            <li><a href="{prefix}services.html">Our Services</a></li>
                            <li><a href="{prefix}projects.html">Latest Projects</a></li>
                            <li><a href="{prefix}blog.html">Blog</a></li>
                            <li><a href="{prefix}contact.html">Contact Us</a></li>
                        </ul>
                    </div>
                </div>
                <div class="col-lg-3 col-md-7">
                    <div class="footer-links">
                        <h3>Contact Us</h3>
                        <div class="footer-contact-item">
                            <div class="icon-box">
                                <img src="{prefix}images/icon-mail.svg" alt="" loading="lazy" decoding="async">
                            </div>
                            <div class="footer-contact-content">
                                <p><a href="mailto:info@grainguys.co.uk">info@grainguys.co.uk</a></p>
                            </div>
                        </div>
                        <div class="footer-contact-item">
                            <div class="icon-box">
                                <img src="{prefix}images/icon-phone.svg" alt="" loading="lazy" decoding="async">
                            </div>
                            <div class="footer-contact-content">
                                <p><a href="tel:07709034572">07709 034572</a></p>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="col-lg-3 col-md-12">
                    <div class="footer-links footer-newsletter-form">
                        <h3>Stay Connected</h3>
                        <p>Call or email for a free quote — we reply as soon as we can.</p>
                        <p class="footer-stay-connected-links"><a href="tel:07709034572">07709 034572</a><br><a href="mailto:info@grainguys.co.uk">info@grainguys.co.uk</a></p>
                    </div>
                </div>
                <div class="col-lg-12">
                    <div class="footer-copyright">
                        <div class="footer-copyright-text">
                            <p>Copyright © 2026 All Rights Reserved</p>
                        </div>
                        <div class="footer-social-links">
                            <ul>
                                <li><a href="https://www.checkatrade.com/trades/grainguys" target="_blank" rel="noopener noreferrer" aria-label="Checkatrade"><span class="footer-social-text">CT</span></a></li>
                                <li><a href="https://www.facebook.com/share/1ZdZhPX12e/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a></li>
                                <li><a href="https://www.tiktok.com/@grain.guys7?_r=1&amp;_t=ZN-97aWIJd8MlC" target="_blank" rel="noopener noreferrer" aria-label="TikTok"><i class="fa-brands fa-tiktok"></i></a></li>
                                <li><a href="https://www.instagram.com/grain_guys?igsh=bGgzYnAzMmdzZWVu&amp;utm_source=qr" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </footer>"""


def scripts(prefix: str, extra: str = "") -> str:
    return f"""    <script src="{prefix}js/jquery-3.7.1.min.js"></script>
    <script src="{prefix}js/bootstrap.min.js"></script>
    <script src="{prefix}js/jquery.slicknav.js"></script>
    <script src="{prefix}js/SmoothScroll.js" defer></script>
    <script src="{prefix}js/parallaxie.js" defer></script>
    <script src="{prefix}js/gsap.min.js" defer></script>
    <script src="{prefix}js/magiccursor.js" defer></script>
    <script src="{prefix}js/SplitText.js" defer></script>
    <script src="{prefix}js/ScrollTrigger.min.js" defer></script>
    <script src="{prefix}js/wow.min.js" defer></script>
    <script src="{prefix}js/function.js"></script>
{extra}"""


def format_date(iso: str) -> str:
    y, m, d = iso.split("-")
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


def build_listing() -> str:
    featured = next(a for a in ARTICLES if a.get("featured"))
    categories = []
    for article in ARTICLES:
        if article["category"] not in categories:
            categories.append(article["category"])

    cards = []
    for article in ARTICLES:
        if article.get("featured"):
            continue
        img = article["image"]
        ext = article["image_ext"]
        cat_slug = article["category"].lower()
        cards.append(
            f"""                <div class="col-lg-4 col-md-6" data-blog-card data-category="{esc(cat_slug)}" data-title="{esc(article['title'])}" data-excerpt="{esc(article['excerpt'])}" data-tags="{esc(' '.join(article['tags']))}">
                    <div class="post-item wow fadeInUp">
                        <div class="post-featured-image">
                            <a href="blog/{article['slug']}.html" data-cursor-text="View">
                                <figure class="image-anime">
                                    <picture>
                                        <source type="image/webp" srcset="images/{img}.webp">
                                        <img src="images/{img}.{ext}" alt="{esc(article['image_alt'])}" loading="lazy" decoding="async" width="800" height="675" style="max-width:100%;height:auto">
                                    </picture>
                                </figure>
                            </a>
                        </div>
                        <div class="post-item-content">
                            <div class="post-card-meta">
                                <span class="blog-category-badge">{esc(article['category'])}</span>
                                <span><time datetime="{article['published']}">{format_date(article['published'])}</time></span>
                                <span>{article['reading_time']} min read</span>
                            </div>
                            <h3><a href="blog/{article['slug']}.html">{esc(article['title'])}</a></h3>
                            <p>{esc(article['excerpt'])}</p>
                            <a href="blog/{article['slug']}.html" class="readmore-btn">Read More</a>
                        </div>
                    </div>
                </div>"""
        )

    filter_btns = [
        '<button type="button" class="is-active" data-category="all" aria-pressed="true">All</button>'
    ]
    for category in categories:
        filter_btns.append(
            f'<button type="button" data-category="{esc(category.lower())}" aria-pressed="false">{esc(category)}</button>'
        )

    f_img = featured["image"]
    f_ext = featured["image_ext"]
    canonical = f"{SITE}/blog.html"
    og_image = f"{SITE}/images/{f_img}.{f_ext}"

    return f"""<!DOCTYPE html>
<html lang="en-GB">
<head>
    <!-- Meta -->
{head_block(
        title="Handyman Tips Blog Birmingham | GrainGuys",
        description="Practical handyman, painting, kitchen fitting and woodwork advice for Birmingham and the West Midlands — from GrainGuys.",
        canonical=canonical,
        og_type="website",
        image=og_image,
        prefix="",
    )}
</head>
<body>
{preloader()}
{header_nav("")}
    <div class="page-header">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="page-header-box">
                        <h1 class="text-anime-style-2" data-cursor="-opaque">Handyman Blog <span>Birmingham &amp; West Midlands</span></h1>
                        <nav aria-label="Breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="index.html">home</a></li>
                                <li class="breadcrumb-item active" aria-current="page">blog</li>
                            </ol>
                        </nav>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <div class="page-blog">
        <div class="container">
            <div class="blog-intro wow fadeInUp">
                <p>Guides and practical tips for homeowners across Birmingham and the West Midlands — covering repairs, painting, furniture assembly, kitchen fitting and custom woodwork. Written to help you plan jobs properly, then book with confidence.</p>
            </div>
            <div class="blog-featured wow fadeInUp">
                <div class="blog-featured-card">
                    <div class="post-featured-image">
                        <a href="blog/{featured['slug']}.html" data-cursor-text="View">
                            <figure class="image-anime">
                                <picture>
                                    <source type="image/webp" srcset="images/{f_img}.webp">
                                    <img src="images/{f_img}.{f_ext}" alt="{esc(featured['image_alt'])}" width="800" height="675" style="max-width:100%;height:auto">
                                </picture>
                            </figure>
                        </a>
                    </div>
                    <div>
                        <div class="blog-featured-meta">
                            <span class="blog-category-badge">Featured</span>
                            <span class="blog-category-badge">{esc(featured['category'])}</span>
                            <span><time datetime="{featured['published']}">{format_date(featured['published'])}</time></span>
                            <span>{featured['reading_time']} min read</span>
                        </div>
                        <h2><a href="blog/{featured['slug']}.html">{esc(featured['title'])}</a></h2>
                        <p>{esc(featured['excerpt'])}</p>
                        <a href="blog/{featured['slug']}.html" class="btn-default">Read article</a>
                    </div>
                </div>
            </div>
            <div class="blog-toolbar wow fadeInUp">
                <div class="blog-search">
                    <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                    <label class="visually-hidden" for="blogSearch">Search articles</label>
                    <input id="blogSearch" type="search" placeholder="Search articles..." autocomplete="off">
                </div>
                <div class="blog-category-filters" role="group" aria-label="Filter by category">
                    {''.join(filter_btns)}
                </div>
            </div>
            <div id="blogEmptyState" class="blog-empty-state">
                <p>No articles match your search. Try another keyword or category.</p>
            </div>
            <div class="row" id="blogPostGrid" data-page-size="6">
{chr(10).join(cards)}
            </div>
            <div class="blog-load-more-wrap is-hidden" id="blogLoadMoreWrap">
                <button type="button" class="btn-default" id="blogLoadMore">Load more</button>
            </div>
            <div class="blog-cta-band wow fadeInUp">
                <h2>Need the job done properly?</h2>
                <p>Tell us about your project in Birmingham or the West Midlands and get a free quote from GrainGuys.</p>
                <a href="contact.html" class="btn-default btn-highlighted">Get a free quote</a>
                <a href="tel:07709034572" class="btn-default">07709 034572</a>
            </div>
        </div>
    </div>
{footer_block("")}
{scripts("", '    <script src="js/blog.js"></script>')}
<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {{
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "{SITE}/"
    }},
    {{
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": "{canonical}"
    }}
  ]
}}
</script>
<script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@type": "Blog",
  "name": "GrainGuys Handyman Blog",
  "url": "{canonical}",
  "description": "Practical handyman and home improvement advice for Birmingham and the West Midlands.",
  "publisher": {{
    "@type": "Organization",
    "name": "GrainGuys",
    "url": "{SITE}/",
    "logo": {{
      "@type": "ImageObject",
      "url": "{SITE}/images/logo.png"
    }}
  }}
}}
</script>
</body>
</html>
"""


def build_article(article: dict) -> str:
    prefix = "../"
    slug = article["slug"]
    canonical = f"{SITE}/blog/{slug}.html"
    image_url = f"{SITE}/images/{article['image']}.{article['image_ext']}"
    toc_items = "\n".join(
        f'                            <li><a href="#{tid}">{esc(label)}</a></li>'
        for tid, label in article["toc"]
    )
    related_cards = []
    for related_slug in article["related"]:
        rel = article_by_slug(related_slug)
        related_cards.append(
            f"""                    <div class="col-lg-4 col-md-6">
                        <div class="post-item">
                            <div class="post-featured-image">
                                <a href="{rel['slug']}.html" data-cursor-text="View">
                                    <figure class="image-anime">
                                        <picture>
                                            <source type="image/webp" srcset="{prefix}images/{rel['image']}.webp">
                                            <img src="{prefix}images/{rel['image']}.{rel['image_ext']}" alt="{esc(rel['image_alt'])}" loading="lazy" decoding="async" width="800" height="675" style="max-width:100%;height:auto">
                                        </picture>
                                    </figure>
                                </a>
                            </div>
                            <div class="post-item-content">
                                <div class="post-card-meta">
                                    <span class="blog-category-badge">{esc(rel['category'])}</span>
                                    <span>{rel['reading_time']} min read</span>
                                </div>
                                <h3><a href="{rel['slug']}.html">{esc(rel['title'])}</a></h3>
                            </div>
                        </div>
                    </div>"""
        )

    tags_html = " ".join(
        f'<a href="{prefix}blog.html?category={quote(article["category"].lower())}">{esc(tag)}</a>'
        for tag in article["tags"]
    )
    service_name, service_href = article["service"]

    return f"""<!DOCTYPE html>
<html lang="en-GB">
<head>
    <!-- Meta -->
{head_block(
        title=article["seo_title"],
        description=article["seo_description"],
        canonical=canonical,
        og_type="article",
        image=image_url,
        prefix=prefix,
    )}
    <meta property="article:published_time" content="{article['published']}">
    <meta property="article:modified_time" content="{article['updated']}">
    <meta property="article:section" content="{esc(article['category'])}">
</head>
<body>
{preloader()}
{header_nav(prefix)}
    <div class="page-header">
        <div class="container">
            <div class="row">
                <div class="col-lg-12">
                    <div class="page-header-box">
                        <h1 class="text-anime-style-2" data-cursor="-opaque">{esc(article['title'])}</h1>
                        <div class="post-article-meta">
                            <span class="blog-category-badge">{esc(article['category'])}</span>
                            <span>By GrainGuys</span>
                            <span><time datetime="{article['published']}">Published {format_date(article['published'])}</time></span>
                            <span><time datetime="{article['updated']}">Updated {format_date(article['updated'])}</time></span>
                            <span>{article['reading_time']} min read</span>
                        </div>
                        <nav aria-label="Breadcrumb">
                            <ol class="breadcrumb">
                                <li class="breadcrumb-item"><a href="{prefix}index.html">home</a></li>
                                <li class="breadcrumb-item"><a href="{prefix}blog.html">blog</a></li>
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
                                <source type="image/webp" srcset="{prefix}images/{article['image']}.webp">
                                <img src="{prefix}images/{article['image']}.{article['image_ext']}" alt="{esc(article['image_alt'])}" width="1200" height="600" style="max-width:100%;height:auto">
                            </picture>
                        </figure>
                    </div>
                </div>
            </div>
            <div class="row">
                <div class="col-lg-12">
                    <div class="post-content">
                        <div class="post-toc wow fadeInUp">
                            <h2>On this page</h2>
                            <ol>
{toc_items}
                            </ol>
                        </div>
                        <div class="post-entry">
{article['body'].strip()}
                            <p><strong>Related service:</strong> <a href="{service_href}">{esc(service_name)}</a></p>
                        </div>
                        <div class="post-tags wow fadeInUp">
                            <div class="tag-links">
                                Tags: {tags_html}
                            </div>
                        </div>
                        <div class="blog-cta-band wow fadeInUp">
                            <h2>Get a free quote</h2>
                            <p>Ready for help with this kind of job in Birmingham or the West Midlands? Contact GrainGuys today.</p>
                            <a href="{prefix}contact.html" class="btn-default btn-highlighted">Get a free quote</a>
                            <a href="tel:07709034572" class="btn-default">Call 07709 034572</a>
                            <a href="mailto:info@grainguys.co.uk" class="btn-default">Email us</a>
                        </div>
                        <div class="post-related">
                            <div class="section-title">
                                <h2 class="text-anime-style-2">Related <span>Articles</span></h2>
                            </div>
                            <div class="row">
{chr(10).join(related_cards)}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
{footer_block(prefix)}
{scripts(prefix)}
<script type="application/ld+json">
{json.dumps({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": article["title"],
  "description": article["seo_description"],
  "image": [image_url],
  "datePublished": article["published"],
  "dateModified": article["updated"],
  "author": {
    "@type": "Organization",
    "name": "GrainGuys",
    "url": f"{SITE}/",
  },
  "publisher": {
    "@type": "Organization",
    "name": "GrainGuys",
    "logo": {
      "@type": "ImageObject",
      "url": f"{SITE}/images/logo.png",
    },
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": canonical,
  },
  "articleSection": article["category"],
  "keywords": ", ".join(article["tags"]),
  "wordCount": max(200, len(re.findall(r"[A-Za-z0-9']+", article["body"]))),
  "inLanguage": "en-GB",
}, indent=2)}
</script>
<script type="application/ld+json">
{json.dumps({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": f"{SITE}/",
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Blog",
      "item": f"{SITE}/blog.html",
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": article["title"],
      "item": canonical,
    },
  ],
}, indent=2)}
</script>
</body>
</html>
"""


def patch_site_nav() -> None:
    nav_needle = '<li class="nav-item"><a class="nav-link" href="projects.html">Projects</a></li>'
    nav_insert = (
        nav_needle
        + '\n                                <li class="nav-item"><a class="nav-link" href="blog.html">Blog</a></li>'
    )
    footer_needle = '<li><a href="projects.html">Latest Projects</a></li>'
    footer_insert = footer_needle + '\n                            <li><a href="blog.html">Blog</a></li>'

    for path in sorted(ROOT.glob("*.html")):
        text = path.read_text(encoding="utf-8")
        original = text
        if 'href="blog.html">Blog</a>' not in text:
            if nav_needle in text:
                text = text.replace(nav_needle, nav_insert, 1)
            if footer_needle in text:
                text = text.replace(footer_needle, footer_insert, 1)
        if text != original:
            path.write_text(text, encoding="utf-8")
            print(f"patched nav: {path.name}")


def update_sitemap() -> None:
    path = ROOT / "sitemap.xml"
    text = path.read_text(encoding="utf-8")
    entries = [
        ("blog.html", "0.8", "weekly"),
    ]
    for article in ARTICLES:
        entries.append((f"blog/{article['slug']}.html", "0.7", "monthly"))

    chunk = []
    for loc, priority, freq in entries:
        chunk.append(
            f"""  <url>
    <loc>{SITE}/{loc}</loc>
    <changefreq>{freq}</changefreq>
    <priority>{priority}</priority>
  </url>"""
        )
    injection = "\n".join(chunk) + "\n"
    if f"{SITE}/blog.html" not in text:
        text = text.replace("</urlset>", injection + "</urlset>")
        path.write_text(text, encoding="utf-8")
        print("sitemap updated")
    else:
        print("sitemap already includes blog")


def main() -> None:
    blog_dir = ROOT / "blog"
    blog_dir.mkdir(exist_ok=True)
    (ROOT / "blog.html").write_text(build_listing(), encoding="utf-8")
    print("wrote blog.html")
    for article in ARTICLES:
        out = blog_dir / f"{article['slug']}.html"
        out.write_text(build_article(article), encoding="utf-8")
        print(f"wrote {out.relative_to(ROOT)}")
    patch_site_nav()
    update_sitemap()


if __name__ == "__main__":
    main()
