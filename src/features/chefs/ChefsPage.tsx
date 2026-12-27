"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import axios from "axios";
import { useEffect, useState, useCallback } from "react";

import "@/styles/Chefs.css";
import see from "@/assets/eye.svg";
import del from "@/assets/deleteButton.svg";
import Swal from "sweetalert2";
import { motion } from "framer-motion"; // Import motion
import ChefsView from "@/features/chefs/components/ChefsView";

function Chefs() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [searchTerm, setSearchTerm] = useState("");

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
          .delete(`${API_URL}/delete-chef/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((response) => {
            Swal.fire(
              "Deleted!",
              response.data, // Display success message from the API
              "success"
            );
            setData((prevData) => prevData.filter((chef) => chef.id !== id)); // Update the state after deletion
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

  const fetchData = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API_URL}/chefs`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setData(response.data);
      setLoading(false);
    } catch (error) {
      setLoading(true);
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  // Filter chef data based on the search term
  const filteredChefs = data.filter((chef) => {
    const fullName = `${chef.first_name} ${chef.last_name}`.toLowerCase();
    return fullName.includes(searchTerm.toLowerCase());
  });

  // Calculate the number of pages after filtering
  const totalPagesFiltered = Math.ceil(filteredChefs.length / itemsPerPage);

  // Extract items for the current page after filtering
  const indexOfLastItemFiltered = currentPage * itemsPerPage;
  const indexOfFirstItemFiltered = indexOfLastItemFiltered - itemsPerPage;
  const currentItemsFiltered = filteredChefs.slice(
    indexOfFirstItemFiltered,
    indexOfLastItemFiltered
  );

  // Pagination navigation
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPagesFiltered));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return <
    ChefsView
      currentItemsFiltered={currentItemsFiltered}
      currentPage={currentPage}
      data={data}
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

export default Chefs;
