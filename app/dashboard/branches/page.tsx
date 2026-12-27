"use client";

import dynamic from "next/dynamic";

// Leaflet reads `window` when it loads, so the map pages render on the client only.
const BranchesPage = dynamic(() => import("@/features/branches/BranchesPage"), { ssr: false });

export default function Page() {
  return <BranchesPage />;
}
