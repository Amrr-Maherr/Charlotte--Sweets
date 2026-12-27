"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import BusinessView from "@/features/business/components/BusinessView";

function Business() {
  const token = getAuthToken();
  const [businessData, setBusinessData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const [deliveries, setDeliveries] = useState<any[]>([]);
  const [selectedDelivery, setSelectedDelivery] = useState("");
  const [fromDate, setFromDate] = useState<any>(null);
  const [toDate, setToDate] = useState<any>(null);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);
  const [searchId, setSearchId] = useState(""); // State for search input
  const [filteredOrders, setFilteredOrders] = useState<any[]>([]); // State for filtered orders

  const BUSINESS_API_ENDPOINT = `${API_URL}/business`;
  const DELIVERIES_API_ENDPOINT =
    `${API_URL}/deliveries`;

  useEffect(() => {
    const fetchDeliveries = async () => {
      try {
        const response = await axios.get(DELIVERIES_API_ENDPOINT, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDeliveries(response.data);
      } catch (error) {
        console.error("Failed to fetch deliveries:", error);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Failed to fetch delivery list!",
        });
      }
    };

    fetchDeliveries();
    handleGetReport();
  }, [token]);

  useEffect(() => {
    if (businessData && businessData.orders) {
      const filtered = businessData.orders.filter((order) =>
        String(order.id).includes(searchId)
      );
      setFilteredOrders(filtered);
    } else {
      setFilteredOrders([]);
    }
  }, [businessData, searchId]);

  const handleGetReport = async () => {
    setLoading(true);
    setError(null);
    try {
      const params: any = {};

      if (fromDate) {
        params.from = moment(fromDate).format("YYYY-MM-DD");
      }
      if (toDate) {
        params.to = moment(toDate).format("YYYY-MM-DD");
      }
      if (selectedDelivery) {
        params.delivery_id = selectedDelivery;
      }

      const response = await axios.get(BUSINESS_API_ENDPOINT, {
        headers: { Authorization: `Bearer ${token}` },
        params: params,
      });
      setBusinessData(response.data);
      console.log("Business Data:", response.data);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Business data fetched successfully!",
      });
    } catch (error) {
      setError("Failed to fetch business data");
      console.error(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to fetch business data!",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDeliveryChange = (event) => {
    setSelectedDelivery(event.target.value);
  };

  const handleFromDateChange = (date) => {
    setFromDate(date);
  };

  const handleToDateChange = (date) => {
    setToDate(date);
  };

  const handleShowDetails = (order) => {
    setSelectedOrder(order);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSearchChange = (event) => {
    setSearchId(event.target.value);
  };

  const getFieldLabel = (field) => {
    switch (field) {
      case "from":
        return "From";
      case "to":
        return "To";
      case "delivery_id":
        return "Delivery ID";
      case "delivery_name":
        return "Delivery Name";
      case "total":
        return "Total Revenue";
      case "cakes":
        return "Cakes Revenue";
      case "flowers":
        return "Flowers Revenue";
      case "Delivery":
        return "Delivery Revenue";
      case "Cash":
        return "Cash Payments";
      case "Visa":
        return "Visa Payments";
      case "orders_count":
        return "Orders Count";
      default:
        return field;
    }
  };

  const getFieldValue = (field) => {
    if (!businessData) return null;
    const value = businessData[field];
    return value === null ? "Not Found" : value;
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
      },
    },
  };

  const renderOrderDetail = (label, value) => {
    const displayValue = value === null ? "Not Found" : value;
    return (
      <tr>
        <th
          style={{
            width: "30%",
            textAlign: "center",
            backgroundColor: "#f2f2f2",
          }}
        >
          {label}
        </th>
        <td style={{ width: "70%" }}>{displayValue}</td>
      </tr>
    );
  };

  return <
    BusinessView
      businessData={businessData}
      cardVariants={cardVariants}
      deliveries={deliveries}
      error={error}
      filteredOrders={filteredOrders}
      fromDate={fromDate}
      getFieldLabel={getFieldLabel}
      getFieldValue={getFieldValue}
      handleCloseModal={handleCloseModal}
      handleDeliveryChange={handleDeliveryChange}
      handleFromDateChange={handleFromDateChange}
      handleGetReport={handleGetReport}
      handleSearchChange={handleSearchChange}
      handleShowDetails={handleShowDetails}
      handleToDateChange={handleToDateChange}
      loading={loading}
      renderOrderDetail={renderOrderDetail}
      searchId={searchId}
      selectedDelivery={selectedDelivery}
      selectedOrder={selectedOrder}
      showModal={showModal}
      toDate={toDate}
    />
  ;

}

export default Business;
