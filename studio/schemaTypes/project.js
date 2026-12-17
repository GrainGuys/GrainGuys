/** Future-facing schema — not yet wired into the public site build (blog MVP first). */
const project = {
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Title",
      type: "string",
      validation: (Rule) => Rule.required(),
    },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (Rule) => Rule.required(),
    },
    {
      name: "summary",
      title: "Summary",
      type: "text",
      rows: 3,
    },
    {
      name: "serviceArea",
      title: "Service area note",
      type: "string",
      description: "Keep to Birmingham / West Midlands / surrounding areas / B42 only.",
      initialValue: "Birmingham & West Midlands",
    },
    {
      name: "published",
      title: "Published",
      type: "boolean",
      initialValue: false,
    },
  ],
};

module.exports = { project };
