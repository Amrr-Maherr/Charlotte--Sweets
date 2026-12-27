"use client";

import { useEffect } from "react";

/**
 * Bootstrap's JavaScript (modals, offcanvas) needs the DOM, so it is loaded
 * after mount instead of at module scope. The module is also exposed on
 * `window.bootstrap` because some pages close modals through the global.
 */
export default function BootstrapClient() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js").then((mod) => {
      (window as unknown as { bootstrap?: unknown }).bootstrap = mod.default ?? mod;
    });
  }, []);

  return null;
}
