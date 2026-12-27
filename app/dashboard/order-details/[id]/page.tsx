"use client";

import dynamic from "next/dynamic";

// Leaflet reads `window` when it loads, so the map pages render on the client only.
const OrderDetailsPage = dynamic(() => import("@/features/orders/OrderDetailsPage"), { ssr: false });

export default function Page() {
  return <OrderDetailsPage />;
}
