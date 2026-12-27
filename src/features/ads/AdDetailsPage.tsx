"use client";

import { useParams } from "next/navigation";
import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import axios from "axios";
import { useEffect, useState } from "react";
import "@/styles/AdDetails.css";
import Loader from "@/components/Loader";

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

  return (
    <section>
      {loading ? (
        <Loader />
      ) : (
        <div className="container single-add-container">
          <div className="row single-add-row">
            <div className="col-12 single-add-col">
              <div className="single-add-card shadow">
                <div className="single-add-image mb-3">
                  <img src={Data.image} alt={Data.title || "Ad Image"} />
                </div>
                <div className="single-add-title">
                  <p>{Data.title}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default AdDetails;
