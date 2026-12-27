"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useEffect, useState, useCallback } from "react";
import "@/styles/SalesRepresentatives.css";

import axios from "axios";
import Delete from "@/assets/deleteButton.svg";
import Eye from "@/assets/eye.svg";
import { motion } from "framer-motion"; // Import motion
import Swal from "sweetalert2"; // Import SweetAlert2
import SalesRepresentativesView from "@/features/delivery/components/SalesRepresentativesView";

function SalesRepresentatives() {
  const [Data, setData] = useState<any[]>([]);
  const [Loading, setLoading] = useState(true);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [searchTerm, setSearchTerm] = useState(""); // State for the search term

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/deliveries`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        console.log(response.data);
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.log(error.response?.data?.message || "An error occurred");
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  // Calculate the number of pages
  const totalPages = Math.ceil(Data.length / itemsPerPage);

  // Extract items for the current page
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = Data.slice(indexOfFirstItem, indexOfLastItem);

  // Pagination navigation
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  // Delete function with SweetAlert2
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`${API_URL}/delete-delivery/${id}`, {
            // Endpoint updated here
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((response) => {
            Swal.fire(
              "Deleted!",
              "Delivery representative deleted successfully.",
              "success"
            );
            setData((prevData) => prevData.filter((rep) => rep.id !== id)); // Update the state after deletion
          })
          .catch((error) => {
            Swal.fire(
              "Error!",
              error.response?.data?.message ||
                "An error occurred during deletion.",
              "error"
            );
          });
      }
    });
  };

  // Filter sales representatives data based on the search term
  const filteredSalesReps = Data.filter((rep) => {
    const fullName = `${rep.first_name} ${rep.last_name}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  // Calculate the number of pages after filtering
  const totalPagesFiltered = Math.ceil(filteredSalesReps.length / itemsPerPage);

  // Extract items for the current page after filtering
  const indexOfLastItemFiltered = currentPage * itemsPerPage;
  const indexOfFirstItemFiltered = indexOfLastItemFiltered - itemsPerPage;
  const currentItemsFiltered = filteredSalesReps.slice(
    indexOfFirstItemFiltered,
    indexOfLastItemFiltered
  );

  return <
    SalesRepresentativesView
      Loading={Loading}
      currentItemsFiltered={currentItemsFiltered}
      currentPage={currentPage}
      handleDelete={handleDelete}
      indexOfFirstItem={indexOfFirstItem}
      nextPage={nextPage}
      prevPage={prevPage}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      totalPagesFiltered={totalPagesFiltered}
    />
  ;

}

export default SalesRepresentatives;
