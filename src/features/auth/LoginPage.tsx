"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { setAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import { useState } from "react";

import "@/styles/Login.css";
import toast, { Toaster } from "react-hot-toast";
import axios from "axios";
import LoginView from "@/features/auth/components/LoginView";

function Login() {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (event) => {
    event.preventDefault();
    if (!Email || !Password) {
      toast.error("Please fill in all fields.");
    } else {
      const formData = {
        email: Email,
        password: Password,
      };
      axios
        .post(`${API_URL}/login`, formData)
        .then((response) => {
          const token = response.data.token;
          setAuthToken(token);
          toast.success("Login successful");
          setEmail("");
          setPassword("");
          router.push("/dashboard/home");
        })
        .catch((error) => {
          toast.error(error.response.data.message);
        });
    }
  };

  return <
    LoginView
      Email={Email}
      Password={Password}
      handleLogin={handleLogin}
      setEmail={setEmail}
      setPassword={setPassword}
    />
  ;

}

export default Login;
