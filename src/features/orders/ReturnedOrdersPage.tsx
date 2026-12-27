"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useEffect, useState } from "react";
import "@/styles/Managers.css"; // Use the same CSS
import axios from "axios";

import eye from "@/assets/eye.svg"; // Or a suitable icon
import ReturnedOrdersView from "@/features/orders/components/ReturnedOrdersView";

function ReturnedOrders() {
  const [Data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [initialLoad, setInitialLoad] = useState(true); // Track initial load

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const params: any = {};
        if (fromDate && toDate) {
          params.from = fromDate;
          params.to = toDate;
        }
        const response = await axios.get(
          `${API_URL}/returned-orders`,
          {
            headers: { Authorization: `Bearer ${token}` },
            params: params,
          }
        );
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching returned orders:", error);
        setData([]);
        setLoading(false);
      }
    };

    fetchData();
    setInitialLoad(false); // Set initialLoad to false after first load
  }, [token, fromDate, toDate]);

  // Calculate the number of pages
  const totalPages = Math.ceil(Data.length / itemsPerPage) || 1;

  // Extract items for the current page
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = Data.slice(indexOfFirstItem, indexOfLastItem);

  // Navigate between pages
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return <
    ReturnedOrdersView
      currentItems={currentItems}
      currentPage={currentPage}
      fromDate={fromDate}
      loading={loading}
      nextPage={nextPage}
      prevPage={prevPage}
      setCurrentPage={setCurrentPage}
      setFromDate={setFromDate}
      setToDate={setToDate}
      toDate={toDate}
      totalPages={totalPages}
    />
  ;

}

export default ReturnedOrders;
