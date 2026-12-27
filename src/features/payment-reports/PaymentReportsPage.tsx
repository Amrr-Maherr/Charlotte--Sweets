"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useState, useEffect } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import moment from "moment";
import Swal from "sweetalert2";
import PaymentReportsView from "@/features/payment-reports/components/PaymentReportsView";

function PaymentReports() {
  const token = getAuthToken();
  const [DeliveryData, setDeliveryData] = useState<any[]>([]);
  const [selectedDelivery, setSelectedDelivery] = useState("");
  const [selectedDate, setSelectedDate] = useState<any>(null);
  const [reportData, setReportData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<any>(null);
  const [isChecked, setIsChecked] = useState(false); // State for the checkbox
  const [ordersData, setOrdersData] = useState<any[]>([]);

  const DELIVERY_API_ENDPOINT =
    `${API_URL}/all-deliveries`;
  const REPORT_API_ENDPOINT =
    `${API_URL}/reports/delivery-summary`;
  const MARK_COMPLETED_API_ENDPOINT =
    `${API_URL}/reports/mark-delivery-completed`; // New endpoint

  useEffect(() => {
    const fetchDeliveries = async () => {
      try {
        const response = await axios.get(DELIVERY_API_ENDPOINT, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDeliveryData(response.data);
      } catch (error) {
        setError("Failed to fetch delivery list");
        console.log(error);
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Failed to fetch delivery list!",
        });
      }
    };

    fetchDeliveries();
  }, [token]);

  const handleDeliveryChange = (event) => {
    setSelectedDelivery(event.target.value);
  };

  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  const handleSubmit = async () => {
    if (!selectedDelivery || !selectedDate) {
      Swal.fire({
        icon: "warning",
        title: "Warning",
        text: "Please select a delivery and a date!",
      });
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formattedDate = moment(selectedDate).format("YYYY-MM-DD");
      const url = `${REPORT_API_ENDPOINT}?delivery_id=${selectedDelivery}&date=${formattedDate}`;
      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = response.data;
      setReportData(data);
      setIsChecked(data["is completed"] === 1); // Set isChecked based on "is completed"

      // Assuming the 'orders' field contains order details
      if (data.orders && Array.isArray(data.orders)) {
        setOrdersData(data.orders);
        console.log("Orders Data:", data.orders); // Log orders data to console
      } else {
        setOrdersData([]); // Set to empty array if no orders or not an array
      }
      console.log("Report Data:", data); // Log report data to console

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Report data fetched successfully!",
      });
    } catch (error) {
      setError("Failed to fetch report data");
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to fetch report data!",
      });
    } finally {
      setLoading(false);
    }
  };

  const getFieldLabel = (field) => {
    switch (field) {
      case "date":
        return "Delivery Date";
      case "delivery_id": {
        // Find the delivery name based on the ID
        const delivery = DeliveryData.find(
          (d) => d.id === reportData.delivery_id
        );
        return delivery ? `Delivery Name` : "Delivery ID"; // Return "Delivery ID" as a fallback
      }
      case "total":
        return "Total Revenue";
      case "cakes":
        return "Cakes Revenue";
      case "flowers":
        return "Flowers Revenue";
      case "net_amount":
        return "Net Amount";
      case "orders_count":
        return "Orders Count";
      default:
        return field;
    }
  };

  const getFieldValue = (field) => {
    if (!reportData) return null; // Return null if reportData is null

    if (field === "delivery_id") {
      // Find the delivery name based on the ID
      const delivery = DeliveryData.find(
        (d) => d.id === reportData.delivery_id
      );
      return delivery ? delivery.name : reportData.delivery_id; // Return delivery name if found, otherwise return the ID
    }

    const value = reportData[field];

    // Check if the value is an object and try to convert it to a string
    if (typeof value === "object" && value !== null) {
      // If it's a Date object, format it
      if (value instanceof Date) {
        return moment(value).format("YYYY-MM-DD HH:mm:ss");
      }
      // Otherwise, try to stringify the object (but be aware of potential issues)
      return JSON.stringify(value);
    }

    return value;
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

  const handleCheckboxChange = async (event) => {
    setIsChecked(event.target.checked);
    const formattedDate = moment(selectedDate).format("YYYY-MM-DD");

    try {
      const response = await axios.post(
        MARK_COMPLETED_API_ENDPOINT,
        null, // No request body
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          params: {
            delivery_id: selectedDelivery,
            date: formattedDate,
          },
        }
      );

      console.log("Mark completed API response:", response.data);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Delivery status updated successfully!",
      });
    } catch (error) {
      console.error("Failed to mark delivery as completed:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to mark delivery as completed!",
      });
    }
  };

  return <
    PaymentReportsView
      DeliveryData={DeliveryData}
      cardVariants={cardVariants}
      error={error}
      getFieldLabel={getFieldLabel}
      getFieldValue={getFieldValue}
      handleCheckboxChange={handleCheckboxChange}
      handleDateChange={handleDateChange}
      handleDeliveryChange={handleDeliveryChange}
      handleSubmit={handleSubmit}
      isChecked={isChecked}
      loading={loading}
      ordersData={ordersData}
      reportData={reportData}
      selectedDate={selectedDate}
      selectedDelivery={selectedDelivery}
    />
  ;

}

export default PaymentReports;
