import { defineCliConfig } from "sanity/cli";

/**
 * Replace projectId after creating a free project at https://www.sanity.io/manage
 * Matching values belong in ../js/cms-config.js and ../cms/sanity.project.json
 */
export default defineCliConfig({
  api: {
    projectId: "YOUR_SANITY_PROJECT_ID",
    dataset: "production",
  },
  studioHost: "grainguys",
});
