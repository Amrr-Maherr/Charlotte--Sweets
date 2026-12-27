"use client";

import { useParams } from "next/navigation";
import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useState, useEffect } from "react";
import axios from "axios";
import Loader from "@/components/Loader";
import "@/styles/ChefsDetails.css";
import { motion } from "framer-motion"; // Import motion
import ChefDetailsView from "@/features/chefs/components/ChefDetailsView";

function ChefsDetails() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [chefData, setChefData] = useState<any>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 5;

  useEffect(() => {
    const fetchChefData = async () => {
      try {
        const token = getAuthToken();
        const response = await axios.get(
          `${API_URL}/chef/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setChefData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching chef data:", error);
        setLoading(false);
      }
    };

    fetchChefData();
  }, [id]);

  if (loading) return <Loader />;

  // Calculate total number of pages
  const totalPages = chefData?.orders
    ? Math.ceil(chefData.orders.length / ordersPerPage)
    : 1;

  // Extract orders for the current page
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = chefData?.orders
    ? chefData.orders.slice(indexOfFirstOrder, indexOfLastOrder)
    : [];

  // Pagination navigation
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return <
    ChefDetailsView
      chefData={chefData}
      currentOrders={currentOrders}
      currentPage={currentPage}
      indexOfFirstOrder={indexOfFirstOrder}
      nextPage={nextPage}
      prevPage={prevPage}
      totalPages={totalPages}
    />
  ;

}

export default ChefsDetails;
