/**
 * GrainGuys CMS (Sanity) public config.
 * Safe to expose projectId + dataset (read-only CDN). Never put write tokens here.
 *
 * Set projectId after creating a project at https://www.sanity.io/manage
 * Leave as YOUR_SANITY_PROJECT_ID to keep the static blog fallback.
 */
window.GRAINGUYS_CMS = {
  provider: "sanity",
  projectId: "YOUR_SANITY_PROJECT_ID",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
};
