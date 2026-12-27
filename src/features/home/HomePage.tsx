"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import { useEffect, useState } from "react";

import OrderBox from "@/features/home/components/HomeOrderBox";
import axios from "axios";
import Loader from "@/components/Loader";
import HomeStatistics from "@/features/home/components/HomeStatistics";
import HomeView from "@/features/home/components/HomeView";

function Home() {
  const [Orders, setOrders] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  useEffect(() => {
    axios
      .get(`${API_URL}/orders-stats`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setLoading(false);
        setOrders(response.data);
      })
      .catch(() => {
        setLoading(true);
      });
  }, [token]);

  return <
    HomeView
      Orders={Orders}
      containerVariants={containerVariants}
      itemVariants={itemVariants}
      loading={loading}
    />
  ;

}

export default Home;
