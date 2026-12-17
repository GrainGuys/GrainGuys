const blogPost = {
  name: "blogPost",
  title: "Blog post",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required().min(8).max(120),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "seoTitle",
      title: "SEO title",
      type: "string",
      validation: (Rule) => Rule.max(70),
    },
    {
      name: "seoDescription",
      title: "SEO description",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.max(160),
    },
    {
      name: "excerpt",
      title: "Excerpt",
      type: "text",
      rows: 3,
      validation: (Rule) => Rule.required().max(280),
    },
    {
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Handyman Tips", value: "Handyman Tips" },
          { title: "Painting & Decorating", value: "Painting & Decorating" },
          { title: "Furniture Assembly", value: "Furniture Assembly" },
          { title: "Kitchen Fitting", value: "Kitchen Fitting" },
          { title: "Custom Woodwork", value: "Custom Woodwork" },
          { title: "Flooring & Tiling", value: "Flooring & Tiling" },
          { title: "General", value: "General" },
        ],
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "tags",
      title: "Tags",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    },
    {
      name: "imageKey",
      title: "Image filename (without extension)",
      type: "string",
      description:
        "Matches files in /images, e.g. general-handyman-image → general-handyman-image.webp/.png",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "imageExt",
      title: "Image fallback extension",
      type: "string",
      initialValue: "png",
      options: {
        list: [
          { title: "png", value: "png" },
          { title: "jpg", value: "jpg" },
          { title: "jpeg", value: "jpeg" },
          { title: "webp", value: "webp" },
        ],
      },
    },
    {
      name: "imageAlt",
      title: "Image alt text",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "coverImage",
      title: "Cover image (Sanity CDN — optional)",
      type: "image",
      options: { hotspot: true },
      description: "If set, the site prefers this over imageKey during the build.",
    },
    {
      name: "publishedAt",
      title: "Published at",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "updatedAt",
      title: "Updated at",
      type: "datetime",
    },
    {
      name: "readingTime",
      title: "Reading time (minutes)",
      type: "number",
      validation: (Rule) => Rule.min(1).max(60),
      initialValue: 6,
    },
    {
      name: "featured",
      title: "Featured on blog index",
      type: "boolean",
      initialValue: false,
    },
    {
      name: "bodyHtml",
      title: "Body (HTML)",
      type: "text",
      rows: 20,
      description:
        "MVP uses HTML so existing GrainGuys articles import cleanly. Prefer semantic tags (h2, p, ul, a).",
      validation: (Rule) => Rule.required().min(40),
    },
    {
      name: "toc",
      title: "Table of contents",
      type: "array",
      of: [
        {
          type: "object",
          name: "tocItem",
          fields: [
            { name: "anchor", type: "string", title: "Anchor id" },
            { name: "label", type: "string", title: "Label" },
          ],
          preview: {
            select: { title: "label", subtitle: "anchor" },
          },
        },
      ],
    },
    {
      name: "relatedSlugs",
      title: "Related post slugs",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "relatedServiceTitle",
      title: "Related service title",
      type: "string",
    },
    {
      name: "relatedServiceUrl",
      title: "Related service URL",
      type: "string",
      description: "Site-relative, e.g. service-general-handyman.html",
    },
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "coverImage",
    },
  },
  orderings: [
    {
      title: "Published (newest)",
      name: "publishedAtDesc",
      by: [{ field: "publishedAt", direction: "desc" }],
    },
  ],
};

module.exports = { blogPost };
