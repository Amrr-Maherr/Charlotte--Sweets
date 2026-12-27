import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/styles/index.css";
import "@/styles/App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "font-awesome/css/font-awesome.min.css";

import BootstrapClient from "@/components/BootstrapClient";

export const metadata: Metadata = {
  title: "Charlotte sweets",
  description: "Admin dashboard for the Charlotte Sweets branches, staff, products and orders.",
  icons: {
    icon: "/brand-logo.png",
    apple: "/logo192.png",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@200..1000&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <BootstrapClient />
      </body>
    </html>
  );
}
