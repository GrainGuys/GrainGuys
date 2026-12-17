import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes/index.js";

const projectId = "YOUR_SANITY_PROJECT_ID";
const dataset = "production";

export default defineConfig({
  name: "grainguys",
  title: "GrainGuys Admin",
  projectId,
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: {
    types: schemaTypes,
  },
});
