/**
 * GrainGuys CMS (Sanity) public config.
 * Safe to expose projectId + dataset (read-only CDN). Never put write tokens here.
 *
 * liveOverlay: set true only after adding https://grainguys.co.uk (and www) as
 * CORS origins in Sanity Manage → API. Until then the static blog HTML is used
 * and no browser fetch runs (avoids console CORS errors).
 */
window.GRAINGUYS_CMS = {
  provider: "sanity",
  projectId: "qp0bjeg6",
  dataset: "production",
  apiVersion: "2025-01-01",
  useCdn: true,
  liveOverlay: false,
};
