#!/usr/bin/env node
/**
 * Fetch published blog posts from Sanity and regenerate static blog HTML
 * using the existing _blog_build.py article shape.
 *
 * Usage:
 *   SANITY_PROJECT_ID=xxxx node scripts/build-blog-from-sanity.mjs
 *   # or set projectId in cms/sanity.project.json
 *
 * Requires Python 3 + _blog_build.py ARTICLES replaced via generated cms/generated/articles.json
 * For MVP this script writes cms/generated/posts.json and prints next steps.
 * Full HTML rebuild can call: python3 scripts/render-blog-from-json.py
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, "..");

function loadProjectConfig() {
  const cfgPath = resolve(root, "cms/sanity.project.json");
  const cfg = JSON.parse(readFileSync(cfgPath, "utf8"));
  const projectId =
    process.env.SANITY_PROJECT_ID ||
    process.env.GRAINGUYS_SANITY_PROJECT_ID ||
    cfg.projectId;
  const dataset = process.env.SANITY_DATASET || cfg.dataset || "production";
  const apiVersion = cfg.apiVersion || "2025-01-01";
  if (!projectId || projectId === "YOUR_SANITY_PROJECT_ID") {
    throw new Error(
      "Set Sanity projectId in cms/sanity.project.json or SANITY_PROJECT_ID env."
    );
  }
  return { projectId, dataset, apiVersion };
}

async function fetchPosts({ projectId, dataset, apiVersion }) {
  const query =
    '*[_type == "blogPost"] | order(publishedAt desc) {' +
    "title, seoTitle, seoDescription, excerpt, category, tags," +
    '"slug": slug.current, imageKey, imageExt, imageAlt,' +
    "publishedAt, updatedAt, readingTime, featured, bodyHtml, toc," +
    "relatedSlugs, relatedServiceTitle, relatedServiceUrl," +
    '"coverUrl": coverImage.asset->url' +
    "}";
  const url =
    `https://${projectId}.api.sanity.io/v${apiVersion}/data/query/${dataset}` +
    `?query=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) {
    throw new Error(`Sanity HTTP ${res.status}: ${await res.text()}`);
  }
  const json = await res.json();
  return json.result || [];
}

function toBuildArticle(post) {
  const published = (post.publishedAt || "").slice(0, 10);
  const updated = (post.updatedAt || post.publishedAt || "").slice(0, 10);
  return {
    slug: post.slug,
    title: post.title,
    seo_title: post.seoTitle || post.title,
    seo_description: post.seoDescription || post.excerpt,
    excerpt: post.excerpt,
    category: post.category,
    tags: post.tags || [],
    image: post.imageKey,
    image_ext: post.imageExt || "png",
    image_alt: post.imageAlt || post.title,
    cover_url: post.coverUrl || null,
    published,
    updated,
    reading_time: post.readingTime || 6,
    featured: !!post.featured,
    service:
      post.relatedServiceTitle && post.relatedServiceUrl
        ? [post.relatedServiceTitle, post.relatedServiceUrl]
        : null,
    related: post.relatedSlugs || [],
    toc: (post.toc || []).map((t) => [t.anchor, t.label]),
    body: post.bodyHtml || "",
  };
}

const cfg = loadProjectConfig();
const posts = await fetchPosts(cfg);
if (!posts.length) {
  console.warn("No blogPost documents returned. Import cms/seed/blog-posts.ndjson first.");
}
const articles = posts.map(toBuildArticle);
const outDir = resolve(root, "cms/generated");
mkdirSync(outDir, { recursive: true });
const outFile = resolve(outDir, "articles.json");
writeFileSync(outFile, JSON.stringify(articles, null, 2) + "\n", "utf8");
console.log(`Wrote ${articles.length} articles → ${outFile}`);

const renderScript = resolve(root, "scripts/render-blog-from-json.py");
if (existsSync(renderScript)) {
  console.log("Next: python3 scripts/render-blog-from-json.py");
} else {
  console.log("Render helper missing; articles JSON is ready for a custom build step.");
}
