"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import axios from "axios";
import { useEffect, useState } from "react";
import "@/styles/NewOrders.css";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import NewOrdersView from "@/features/orders/components/NewOrdersView";

function NewOrders() {
  const [Data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [selectedDate, setSelectedDate] = useState<any>(null); // State for selected date
  const [filteredData, setFilteredData] = useState<any[]>([]); // State for filtered data

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${API_URL}/new-orders`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);
        setFilteredData(response.data); // Initialize filtered data with all data
        setLoading(false);
      } catch (error) {
        console.error("Error fetching new orders:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  useEffect(() => {
    // Function to filter data based on Delivery Date
    const filterData = () => {
      let filtered = Data;

      // Filter by Delivery Date if a date is selected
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
  }, [selectedDate, Data]);

  // Function to handle Delivery Date selection
  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return <
    NewOrdersView
      currentItems={currentItems}
      currentPage={currentPage}
      handleDateChange={handleDateChange}
      nextPage={nextPage}
      prevPage={prevPage}
      selectedDate={selectedDate}
      totalPages={totalPages}
    />
  ;

}

export default NewOrders;
