"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import axios from "axios";
import { useEffect, useState, useCallback } from "react";

import Loader from "@/components/Loader";
import "@/styles/Roses.css";
import AddButton from "@/components/AddButton";
import toast, { Toaster } from "react-hot-toast";
import Swal from "sweetalert2";
import FlowersView from "@/features/flowers/components/FlowersView";

function Roses() {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [branches, setBranches] = useState<any[]>([]); // State for branch list
  const [RoseBranch, setRoseBranch] = useState("");
  const [RoseTitle, setRoseTitle] = useState("");
  const token = getAuthToken();

  // States for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5; // You can adjust this value

  // State for search term
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchData();
    fetchBranches(); // Fetch branch list on component mount
  }, [token]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${API_URL}/flowers`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setData(response.data);
      setLoading(false);
    } catch (error) {
      console.log(error.response.data.message);
      setLoading(false);
    }
  };

  const fetchBranches = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/branches`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setBranches(response.data);
    } catch (error) {
      console.log("Error fetching branches:", error);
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
          .delete(`${API_URL}/flower/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((response) => {
            Swal.fire(
              "Deleted!",
              "Rose deleted successfully.", // Success message
              "success"
            );
            fetchData(); // Refresh data after deletion
          })
          .catch((error) => {
            console.log(error.response.data);
            toast.error("Failed to delete rose."); // Show error message
          });
      }
    });
  };

  const handleShowModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handelAdd = async () => {
    if (!RoseTitle || !RoseBranch) {
      toast.error("Please fill in all fields."); // Use toast to display error message
    } else {
      try {
        const formData = {
          type: RoseTitle,
          branch_id: RoseBranch,
        };
        const response = await axios.post(
          `${API_URL}/store-flower`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        console.log(response.data);
        toast.success("Rose added successfully."); // Use toast to display success message
        fetchData(); // Refresh data after addition
        handleCloseModal(); // Close the Modal after addition
      } catch (error) {
        toast.error(error.response.data.message); // Use toast to display error message
      }
    }
  };

  useEffect(() => {
    if (showModal) {
      const modalElement = document.getElementById("addRoseModal");
      if (modalElement) {
        // Bootstrap's JavaScript is loaded after mount (see BootstrapClient).
        const bootstrap = (window as any).bootstrap;
        if (!bootstrap) {
          return;
        }

        const modal = new bootstrap.Modal(modalElement);
        modal.show();

        return () => {
          modal.hide();
        };
      }
    }
  }, [showModal]);

  // Filter data based on search term
  const filteredData = data.filter((item) =>
    item.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Calculate the total number of pages
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);

  // Get current items
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredData.slice(indexOfFirstItem, indexOfLastItem);

  // Pagination functions
  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

  return <
    FlowersView
      branches={branches}
      currentItems={currentItems}
      currentPage={currentPage}
      data={data}
      handelAdd={handelAdd}
      handelDelete={handelDelete}
      handleCloseModal={handleCloseModal}
      handleShowModal={handleShowModal}
      loading={loading}
      nextPage={nextPage}
      prevPage={prevPage}
      searchTerm={searchTerm}
      setRoseBranch={setRoseBranch}
      setRoseTitle={setRoseTitle}
      setSearchTerm={setSearchTerm}
      totalPages={totalPages}
    />
  ;

}

export default Roses;
