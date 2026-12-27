"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2";

import Acc from "@/assets/Group 12.png";
import Dec from "@/assets/Group 13.png";
import "@/styles/AllRequests.css";
import AllRequestsView from "@/features/orders/components/AllRequestsView";

function AllRequests() {
  const [requests, setRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();

  useEffect(() => {
    const fetchAllRequests = async () => {
      setLoading(true);
      try {
        const managersResponse = await axios.get(
          `${API_URL}/pending-managers`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const salesResponse = await axios.get(
          `${API_URL}/pending-sales`,
          { headers: { Authorization: `Bearer ${token}` } }
        );

        const allRequestsData = [
          ...(managersResponse.data.data || []).map((manager) => ({
            ...manager,
            type: "Manager",
            role: managersResponse.data.key,
          })),
          ...(salesResponse.data.data || []).map((sale) => ({
            ...sale,
            type: "Sales Representative",
            role: salesResponse.data.key,
          })),
        ];

        setRequests(allRequestsData);
        console.log("All Request Data", allRequestsData);
      } catch (error) {
        console.error("Error fetching requests:", error);
        console.error("Error message:", error.response?.data?.message);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchAllRequests();
    } else {
      console.warn("No AuthToken found in localStorage. Requests not fetched.");
      setLoading(false);
    }
  }, [token]);

  const handleAccept = (id, type) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Are you sure you want to accept this ${
        type === "Manager" ? "manager" : "sales representative"
      }?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, accept!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        const endpoint =
          type === "Manager"
            ? `${API_URL}/accept-manager/${id}`
            : `${API_URL}/accept-sale/${id}`;

        axios
          .post(
            // Changed to POST
            endpoint,
            {},
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          )
          .then((response) => {
            Swal.fire(
              "Accepted!",
              `The ${
                type === "Manager" ? "manager" : "sales representative"
              } has been successfully accepted.`,
              "success"
            );
            setRequests(requests.filter((request) => request.id !== id));
          })
          .catch((error) => {
            console.error(`Error accepting ${type}:`, error);
            Swal.fire(
              "Error!",
              `An error occurred while accepting the ${
                type === "Manager" ? "manager" : "sales representative"
              }.`,
              "error"
            );
          });
      }
    });
  };

  const handleReject = (id, type) => {
    Swal.fire({
      title: "Are you sure?",
      text: `Are you sure you want to reject this ${
        type === "Manager" ? "manager" : "sales representative"
      }?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, reject!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        const endpoint =
          type === "Manager"
            ? `${API_URL}/reject-manager/${id}`
            : `${API_URL}/reject-sale/${id}`;

        axios
          .post(
            // Changed to POST
            endpoint,
            {},
            {
              headers: { Authorization: `Bearer ${token}` },
            }
          )
          .then((response) => {
            Swal.fire(
              "Rejected!",
              `The ${
                type === "Manager" ? "manager" : "sales representative"
              } has been successfully rejected.`,
              "success"
            );
            setRequests(requests.filter((request) => request.id !== id));
          })
          .catch((error) => {
            console.error(`Error rejecting ${type}:`, error);
            Swal.fire(
              "Error!",
              `An error occurred while rejecting the ${
                type === "Manager" ? "manager" : "sales representative"
              }.`,
              "error"
            );
          });
      }
    });
  };

  return <
    AllRequestsView
      handleAccept={handleAccept}
      handleReject={handleReject}
      loading={loading}
      requests={requests}
    />
  ;

}

export default AllRequests;
