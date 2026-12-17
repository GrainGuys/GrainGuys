const { defineConfig } = require("sanity");
const { structureTool } = require("sanity/structure");
const { visionTool } = require("@sanity/vision");
const { schemaTypes } = require("./schemaTypes");

module.exports = defineConfig({
  name: "grainguys",
  title: "GrainGuys Admin",
  projectId: "qp0bjeg6",
  dataset: "production",
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
