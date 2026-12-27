"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useEffect, useState } from "react";

import axios from "axios";
import DeliveredOrdersView from "@/features/orders/components/DeliveredOrdersView";

function DeliveredOrders() {
  const [Data, setData] = useState<any[]>([]); // Set initial state to empty array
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
          `${API_URL}/delivered-orders`,
          {
            headers: { Authorization: `Bearer ${token}` },
            params: params,
          }
        );
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching delivered orders:", error);
        setData([]);
        setLoading(false);
      }
    };

    fetchData();
    setInitialLoad(false); // Set initialLoad to false after first load
  }, [token, fromDate, toDate]); // Run useEffect when token, fromDate, or toDate change

  const totalPages = Math.ceil(Data.length / itemsPerPage) || 1;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = Data.slice(indexOfFirstItem, indexOfLastItem);

  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return <
    DeliveredOrdersView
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

export default DeliveredOrders;
