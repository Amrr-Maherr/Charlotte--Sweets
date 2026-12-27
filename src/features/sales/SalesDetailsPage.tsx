"use client";

import { useParams } from "next/navigation";
import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "@/components/Loader";

import { motion } from "framer-motion"; // Import motion
import SalesDetailsView from "@/features/sales/components/SalesDetailsView";

function SalesDetails() {
  const { id } = useParams();
  const [Data, setData] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const ordersPerPage = 5;

  useEffect(() => {
    axios
      .get(`${API_URL}/sale/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        console.log(response.data);
        setData(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
      });
  }, [id, token]);

  if (loading) return <Loader />;

  // Calculate the number of pages
  const totalPages = Data?.orders
    ? Math.ceil(Data.orders.length / ordersPerPage)
    : 1;

  // Extract orders for the current page
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = Data?.orders
    ? Data.orders.slice(indexOfFirstOrder, indexOfLastOrder)
    : [];

  // Pagination navigation
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return <
    SalesDetailsView
      Data={Data}
      currentOrders={currentOrders}
      currentPage={currentPage}
      indexOfFirstOrder={indexOfFirstOrder}
      nextPage={nextPage}
      prevPage={prevPage}
      totalPages={totalPages}
    />
  ;

}

export default SalesDetails;
