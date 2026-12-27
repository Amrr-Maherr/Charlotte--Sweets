/**
 * Base URL of the REST API the dashboard talks to.
 *
 * Set NEXT_PUBLIC_API_URL to point at a real backend, for example
 *   NEXT_PUBLIC_API_URL=https://management.mlmcosmo.com/api
 * With no value, development falls back to the local demo API (`npm run demo`)
 * and a production build falls back to this app's own /api route, which serves
 * the same demo data (see app/api/[...path]/route.ts).
 */
const fallback =
  process.env.NODE_ENV === "development" ? "http://localhost:4000/api" : "/api";

export const API_URL = process.env.NEXT_PUBLIC_API_URL || fallback;
