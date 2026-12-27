"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import "@/styles/Ads.css";
import icon from "@/assets/Icon.png";
import DeleteIcon from "@/assets/deleteButton.svg";
import Eye from "@/assets/eye.svg";

import axios from "axios";
import { useEffect, useState } from "react";

import Swal from "sweetalert2"; // Import SweetAlert2
import AdsView from "@/features/ads/components/AdsView";

function Ads() {
  const [adTitle, setTitle] = useState("");
  const [adImg, setImage] = useState<any>(null);
  const [AdsData, setAdsData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const getData = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/banners`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setAdsData(response.data);
      console.log(response.data);
      setLoading(false);
    } catch (error) {
      console.log(error.response.data.message);
      setLoading(false);
    }
  };
  useEffect(() => {
    getData();
  }, [token]);

  // Calculate the number of pages
  const totalPages = Math.ceil(AdsData.length / itemsPerPage);

  // Extract items for the current page
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = AdsData.slice(indexOfFirstItem, indexOfLastItem);

  // Pagination navigation
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  const handleAdd = async () => {
    if (!adTitle || !adImg) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Please fill in all fields before submitting",
      });
      return;
    }

    const formData = new FormData();
    formData.append("title", adTitle);
    formData.append("image", adImg);

    try {
      const response = await axios.post(
        `${API_URL}/banner`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: response.data,
      });
      getData();
    } catch (error) {
      console.log(error.response.data.message);
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: error.response.data.message,
      });
    }
  };

  const handelDelete = (id) => {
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
          .delete(`${API_URL}/banner/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((response) => {
            Swal.fire("Deleted!", response.data, "success");
            getData();
          })
          .catch((error) => {
            Swal.fire(
              "Error!",
              error?.response?.data?.message || "An error occurred",
              "error"
            );
          });
      }
    });
  };

  return <
    AdsView
      currentItems={currentItems}
      currentPage={currentPage}
      handelDelete={handelDelete}
      handleAdd={handleAdd}
      indexOfFirstItem={indexOfFirstItem}
      loading={loading}
      nextPage={nextPage}
      prevPage={prevPage}
      setImage={setImage}
      setTitle={setTitle}
      totalPages={totalPages}
    />
  ;

}

export default Ads;
