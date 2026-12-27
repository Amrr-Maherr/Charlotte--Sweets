"use client";

import { useParams } from "next/navigation";
import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import axios from "axios";
import { useEffect, useState } from "react";
import Loader from "@/components/Loader";
import "@/styles/Details.css"; // Import CSS
import { motion } from "framer-motion"; // Import motion
import SalesRepresentativeDetailsView from "@/features/delivery/components/SalesRepresentativeDetailsView";

function SalesRepresentativesDetails() {
  const { id } = useParams();
  const [Data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/delivery/${id}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );
        console.log(response.data);
        setData(response.data);
        setLoading(false);
      } catch (error) {
        console.log(error.response?.data);
        setLoading(false);
      }
    };

    fetchData();
  }, [id, token]);

  if (loading) {
    return <Loader />;
  }

  return <
    SalesRepresentativeDetailsView
      Data={Data}
    />
  ;

}

export default SalesRepresentativesDetails;
