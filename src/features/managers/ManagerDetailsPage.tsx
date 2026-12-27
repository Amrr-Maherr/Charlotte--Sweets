"use client";

import { useParams } from "next/navigation";
import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import "@/styles/Details.css";
import axios from "axios";

import { motion } from "framer-motion"; // Import motion
import ManagerDetailsView from "@/features/managers/components/ManagerDetailsView";

function Details() {
  const [Manager, setManager] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();
  const { id } = useParams();

  useEffect(() => {
    axios
      .get(`${API_URL}/manager/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setManager(response.data);
        setLoading(false);
      })
      .catch((error) => {
        setLoading(false);
      });
  }, [token, id]);

  return <
    ManagerDetailsView
      Manager={Manager}
      loading={loading}
    />
  ;

}

export default Details;
