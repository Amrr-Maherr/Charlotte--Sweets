/**
 * Base URL of the REST API the dashboard talks to.
 *
 * Set NEXT_PUBLIC_API_URL to point at a real backend, for example
 *   NEXT_PUBLIC_API_URL=https://management.mlmcosmo.com/api
 * With no value it falls back to the local demo API (`npm run demo`).
 */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000/api";
