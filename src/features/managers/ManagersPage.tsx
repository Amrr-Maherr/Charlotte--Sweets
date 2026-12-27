"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useEffect, useState, useCallback } from "react";
import "@/styles/Managers.css";
import axios from "axios";

import deleteIcon from "@/assets/deleteButton.svg";
import eye from "@/assets/eye.svg";
import { Toaster } from "react-hot-toast";
import Swal from "sweetalert2"; // Import SweetAlert2
import { motion } from "framer-motion"; // Import motion
import ManagersView from "@/features/managers/components/ManagersView";

function Managers() {
  const [Data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [searchTerm, setSearchTerm] = useState(""); // State for the search term

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/managers`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        console.log(response.data);
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.log(error.response.data.message);
        setLoading(false);
      }
    };
    fetchData();
  }, [token]);

  // Calculate total number of pages
  const totalPages = Math.ceil(Data.length / itemsPerPage);

  // Extract items for the current page
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = Data.slice(indexOfFirstItem, indexOfLastItem);

  // Pagination navigation
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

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
          .delete(`${API_URL}/delete-manager/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((response) => {
            Swal.fire(
              "Deleted!",
              response.data, // Display success message from the API
              "success"
            );
            setData((prevData) =>
              prevData.filter((manager) => manager.id !== id)
            ); // Update the state after deletion
          })
          .catch((error) => {
            Swal.fire(
              "Error!",
              error.response?.data?.message ||
                "An error occurred during deletion.", // Display error message from the API or a general message
              "error"
            );
          });
      }
    });
  };

  // Filter manager data based on the search term
  const filteredManagers = Data.filter((manager) => {
    const fullName = `${manager.first_name} ${manager.last_name}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  // Calculate the number of pages after filtering
  const totalPagesFiltered = Math.ceil(filteredManagers.length / itemsPerPage);

  // Extract items for the current page after filtering
  const indexOfLastItemFiltered = currentPage * itemsPerPage;
  const indexOfFirstItemFiltered = indexOfLastItemFiltered - itemsPerPage;
  const currentItemsFiltered = filteredManagers.slice(
    indexOfFirstItemFiltered,
    indexOfLastItemFiltered
  );
  return (
    <ManagersView
      {...{ currentItemsFiltered, currentPage, handleDelete, loading, nextPage, prevPage, searchTerm, setSearchTerm, totalPagesFiltered }}
    />
  );

}
export default Managers;
