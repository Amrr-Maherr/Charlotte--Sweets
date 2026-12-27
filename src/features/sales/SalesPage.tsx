"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useEffect, useState, useCallback } from "react";
import "@/styles/Sales.css";
import axios from "axios";
import eye from "@/assets/eye.svg";

import DeleteIcon from "@/assets/deleteButton.svg";
import Swal from "sweetalert2";
import SalesView from "@/features/sales/components/SalesView";

function Sales() {
  const [Data, seData] = useState<any[]>([]);
  const [loading, setloading] = useState(true);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [searchTerm, setSearchTerm] = useState(""); // State for the search term

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/sales`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        seData(response.data);
        setloading(false);
      } catch (error) {
        setloading(true);
      }
    };

    fetchData();
  }, [token]);

  // Delete function
  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then(async (result) => {
      // Use async/await
      if (result.isConfirmed) {
        try {
          const response = await axios.delete(
            `${API_URL}/delete-sale/${id}`, // Endpoint edited
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          );
          Swal.fire("Deleted!", response.data, "success");
          seData((prevData) => prevData.filter((sale) => sale.id !== id));
        } catch (error) {
          Swal.fire(
            "Error!",
            error.response?.data?.message ||
              "An error occurred during deletion.",
            "error"
          );
        }
      }
    });
  };

  // Filter sales data based on the search term
  const filteredSales = Data.filter((sale) => {
    const fullName = `${sale.first_name} ${sale.last_name}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  // Calculate the number of pages after filtering
  const totalPagesFiltered = Math.ceil(filteredSales.length / itemsPerPage);

  // Extract items for the current page after filtering
  const indexOfLastItemFiltered = currentPage * itemsPerPage;
  const indexOfFirstItemFiltered = indexOfLastItemFiltered - itemsPerPage;
  const currentItemsFiltered = filteredSales.slice(
    indexOfFirstItemFiltered,
    indexOfLastItemFiltered
  );

  // Pagination navigation
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPagesFiltered));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return <
    SalesView
      currentItemsFiltered={currentItemsFiltered}
      currentPage={currentPage}
      handleDelete={handleDelete}
      loading={loading}
      nextPage={nextPage}
      prevPage={prevPage}
      searchTerm={searchTerm}
      setSearchTerm={setSearchTerm}
      totalPagesFiltered={totalPagesFiltered}
    />
  ;

}

export default Sales;
