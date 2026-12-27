"use client";

import { useParams } from "next/navigation";
import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import React, { useEffect, useState } from "react";
import axios from "axios";
import Loader from "@/components/Loader";

import "@/styles/BranchDetails.css";
import BranchDetailsView from "@/features/branches/components/BranchDetailsView";

function BranchDetails() {
  const { id } = useParams();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/branches/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching branch details:", error);
        console.log("Error Response Data:", error.response?.data);
        setLoading(false);
      }
    };

    fetchData();
  }, [id, token]);

  if (loading) {
    return <Loader />;
  }

  if (!data) {
    return <p>No data found for branch with ID: {id}</p>;
  }

  return <
    BranchDetailsView
      data={data}
    />
  ;

}

export default BranchDetails;
