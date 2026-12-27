import type { ReactNode } from "react";

import NavBar from "@/components/NavBar";
import SideBar from "@/components/SideBar";
import "@/styles/Dashboard.css";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <section className="dashboard-container">
      <div className="container-fluid dashboard-wrapper p-0">
        <NavBar />
        <div className="dashboard-content-area">
          <div className="dashboard-sidebar">
            <SideBar />
          </div>
          <div className="dashboard-outlet">{children}</div>
        </div>
      </div>
    </section>
  );
}
