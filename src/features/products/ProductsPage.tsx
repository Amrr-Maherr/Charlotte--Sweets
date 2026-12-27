"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import axios from "axios";
import { useEffect, useState, useCallback } from "react";
import "@/styles/Products.css";
import Loader from "@/components/Loader";

import toast, { Toaster } from "react-hot-toast";
import AddButton from "@/components/AddButton";
import ProductsView from "@/features/products/components/ProductsView";

function Products() {
  const [Data, setData] = useState<any[]>([]);
  const [branches, setBranches] = useState<any[]>([]);
  const [productName, setProductName] = useState("");
  const [productImage, setProductImage] = useState<any>(null);
  const [productBranch, setProductBranch] = useState("");
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();

  // States for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // Number of items per page

  // State for search term
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch data - only on initial mount
  useEffect(() => {
    fetchData();
    fetchBranches();
  }, [token]);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${API_URL}/products`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setData(response.data);
      setLoading(false);
      console.log(response.data);
    } catch (error) {
      setLoading(false);
      console.error(error);
    }
  }, [token]);

  const fetchBranches = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API_URL}/branches`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setBranches(response.data);
    } catch (error) {
      console.error(error);
    }
  }, [token]);

  const handelAddProduct = () => {
    if (!productName || !productImage || !productBranch) {
      toast.error("Please fill in all fields");
    } else {
      const formData = new FormData();
      formData.append("name", productName);
      formData.append("branch_id", productBranch);
      formData.append("image", productImage);

      axios
        .post(`${API_URL}/store-product`, formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        })
        .then((response) => {
          console.log(response.data.message);
          toast.success("Product added successfully");
          fetchData(); // Update the product list after adding
        })
        .catch((error) => {
          toast.error(
            error.response?.data?.message ||
              "An error occurred while adding the product"
          );
        });
    }
  };

  // Filter products based on search term
  const filteredProducts = Data.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate the total number of pages
  const totalPagesFiltered = Math.ceil(filteredProducts.length / itemsPerPage);

  // Get current items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem
  );

  // Pagination functions
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPagesFiltered));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return <
    ProductsView
      branches={branches}
      currentItems={currentItems}
      currentPage={currentPage}
      handelAddProduct={handelAddProduct}
      loading={loading}
      nextPage={nextPage}
      prevPage={prevPage}
      searchTerm={searchTerm}
      setProductBranch={setProductBranch}
      setProductImage={setProductImage}
      setProductName={setProductName}
      setSearchTerm={setSearchTerm}
      totalPagesFiltered={totalPagesFiltered}
    />
  ;

}

export default Products;
