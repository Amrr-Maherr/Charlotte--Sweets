/**
 * Demo API middleware for json-server.
 *
 * The dashboard calls the real backend under /api/*. demo/routes.json maps those
 * paths onto the collections in db.json; this middleware answers the endpoints
 * that are actions rather than plain REST reads (login, logout, accept/reject,
 * store-*, password change) so the whole UI can be walked without a backend.
 */
const path = require("path");
const fs = require("fs");

const dbPath = path.join(__dirname, "db.json");

function readDb() {
  return JSON.parse(fs.readFileSync(dbPath, "utf-8"));
}

module.exports = (req, res, next) => {
  const url = req.url.split("?")[0];
  const route = url.replace(/^\/api/, "");
  const method = req.method;

  if (route === "/login" && method === "POST") {
    return res.json({ token: "demo-token" });
  }

  if (route === "/logout") {
    return res.json({ message: "Logged out" });
  }

  if (route === "/change-password" && method === "POST") {
    return res.json({ message: "Password changed" });
  }

  if (route === "/profile" && method !== "GET") {
    return res.json(readDb().profile);
  }

  if (route.startsWith("/reports/mark-delivery-completed")) {
    return res.json({ message: "Delivery marked as completed" });
  }

  if (route === "/reports/delivery-summary") {
    return res.json(readDb()["delivery-summary"]);
  }

  // Action endpoints: accept/reject/delete-* and store-*
  if (/^\/(accept|reject|delete)-/.test(route)) {
    return res.json({ message: "Demo mode: request accepted", success: true });
  }

  if (/^\/store-/.test(route) && method === "POST") {
    return res.status(201).json({ message: "Demo mode: item saved", success: true });
  }

  next();
};
