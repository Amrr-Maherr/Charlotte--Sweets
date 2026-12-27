"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useEffect, useState } from "react";
import "@/styles/Managers.css";
import axios from "axios";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import RejectedOrdersView from "@/features/orders/components/RejectedOrdersView";

function RejectedOrders() {
  const [Data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [selectedDate, setSelectedDate] = useState<any>(null); // State for selected date
  const [filteredData, setFilteredData] = useState<any[]>([]); // State for filtered data

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${API_URL}/rejected-orders`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);
        setFilteredData(response.data); // Initialize filtered data with all data
        setLoading(false);
      } catch (error) {
        console.error("Error fetching rejected orders:", error);
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  useEffect(() => {
    // Function to filter data based on rejection date
    const filterData = () => {
      let filtered = Data;

      // Filter by rejection date if a date is selected
      if (selectedDate) {
        const formattedDate = moment(selectedDate).format("YYYY-MM-DD");
        filtered = filtered.filter((order) => {
          return (
            order.delivery_date && order.delivery_date.includes(formattedDate)
          );
        });
      }

      setFilteredData(filtered);
      setCurrentPage(1); // Reset to the first page after filtering
    };

    filterData();
  }, [Data, selectedDate]);

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  // Navigate between pages
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  return <
    RejectedOrdersView
      currentItems={currentItems}
      currentPage={currentPage}
      handleDateChange={handleDateChange}
      loading={loading}
      nextPage={nextPage}
      prevPage={prevPage}
      selectedDate={selectedDate}
      totalPages={totalPages}
    />
  ;

}

export default RejectedOrders;
