"use client";

import { useParams } from "next/navigation";
import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import axios from "axios";
import { useEffect, useState } from "react";
import "@/styles/AdDetails.css";
import AdDetailsView from "@/features/ads/components/AdDetailsView";

function AdDetails() {
  const { id } = useParams();
  const token = getAuthToken() // لا داعي لـ JSON.parse لأن التوكن نص
  const [Data, setData] = useState<any>({}); // ضبط الحالة الأولية ككائن
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`${API_URL}/banner/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((response) => {
        setData(response.data); // تعيين الكائن المسترجع مباشرةً
        setLoading(false);
      })
      .catch((error) => {
        console.log(error.response?.data?.message || "Error fetching data");
        setLoading(false); // التأكد من إنهاء التحميل عند الخطأ
      });
  }, [token, id]);

  return <
    AdDetailsView
      Data={Data}
      loading={loading}
    />
  ;

}

export default AdDetails;
