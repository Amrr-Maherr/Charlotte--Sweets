"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getAuthToken, clearAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React from "react";
import "@/styles/SideBar.css";
import { motion } from "framer-motion";
import axios from "axios";

function SideBar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      const token = getAuthToken();
      await axios.post(
        `${API_URL}/logout`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      clearAuthToken();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <>
      <aside className="d-none d-lg-block">
        <ul>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/home"
              className={
                pathname === "/dashboard/home" ? "active" : ""
              }
              aria-current={
                pathname === "/dashboard/home" ? "page" : undefined
              }
            >
              <i className="fa fa-home"></i> Home
            </Link>
          </motion.li>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/branches"
              className={
                pathname === "/dashboard/branches" ? "active" : ""
              }
              aria-current={
                pathname === "/dashboard/branches" ? "page" : undefined
              }
            >
              <i className="fa fa-code-fork"></i> Branches
            </Link>
          </motion.li>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/managers"
              className={
                pathname === "/dashboard/managers" ? "active" : ""
              }
              aria-current={
                pathname === "/dashboard/managers" ? "page" : undefined
              }
            >
              <i className="fa fa-users"></i> Managers
            </Link>
          </motion.li>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/chefs"
              className={
                pathname === "/dashboard/chefs" ? "active" : ""
              }
              aria-current={
                pathname === "/dashboard/chefs" ? "page" : undefined
              }
            >
              <i className="fa fa-cutlery"></i> Chefs
            </Link>
          </motion.li>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/sales-representatives"
              className={
                pathname === "/dashboard/sales-representatives"
                  ? "active"
                  : ""
              }
              aria-current={
                pathname === "/dashboard/sales-representatives"
                  ? "page"
                  : undefined
              }
            >
              <i className="fa fa-truck"></i> Delivery
            </Link>
          </motion.li>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/sales"
              className={
                pathname === "/dashboard/sales" ? "active" : ""
              }
              aria-current={
                pathname === "/dashboard/sales" ? "page" : undefined
              }
            >
              <i className="fa fa-line-chart"></i> Sales
            </Link>
          </motion.li>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/ads"
              className={pathname === "/dashboard/ads" ? "active" : ""}
              aria-current={
                pathname === "/dashboard/ads" ? "page" : undefined
              }
            >
              <i className="fa fa-bullhorn"></i> Ads
            </Link>
          </motion.li>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/specialties"
              className={
                pathname === "/dashboard/specialties" ? "active" : ""
              }
              aria-current={
                pathname === "/dashboard/specialties"
                  ? "page"
                  : undefined
              }
            >
              <i className="fa fa-briefcase"></i> Specialties
            </Link>
          </motion.li>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/payment-reports"
              className={
                pathname === "/dashboard/payment-reports"
                  ? "active"
                  : ""
              }
              aria-current={
                pathname === "/dashboard/payment-reports"
                  ? "page"
                  : undefined
              }
            >
              <i className="fa fa-file-text"></i> Reports
            </Link>
          </motion.li>
          {/* Business Link */}
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/business"
              className={
                pathname === "/dashboard/business" ? "active" : ""
              }
              aria-current={
                pathname === "/dashboard/business" ? "page" : undefined
              }
            >
              <i className="fa fa-building"></i> Business
            </Link>
          </motion.li>
          {/* Profile Link */}
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link
              href="/dashboard/profile"
              className={
                pathname === "/dashboard/profile" ? "active" : ""
              }
              aria-current={
                pathname === "/dashboard/profile" ? "page" : undefined
              }
            >
              <i className="fa fa-user"></i> Profile
            </Link>
          </motion.li>
          <motion.li whileTap={{ scale: 0.9 }}>
            <Link href="#" className="logout-link" onClick={handleLogout}>
              <i className="fa fa-sign-out"></i> Logout
            </Link>
          </motion.li>
        </ul>
      </aside>
    </>
  );
}

export default SideBar;
