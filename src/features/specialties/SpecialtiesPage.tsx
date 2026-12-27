"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import axios from "axios";
import { useEffect, useState, useCallback, useRef } from "react";
import "@/styles/Specialties.css";
import Loader from "@/components/Loader";

import AddButton from "@/components/AddButton";
import Swal from "sweetalert2";

import toast, { Toaster } from "react-hot-toast";
import SpecialtiesView from "@/features/specialties/components/SpecialtiesView";

function Specialties() {
  const [loading, setLoading] = useState(true);
  const [Data, setData] = useState<any[]>([]);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [searchTerm, setSearchTerm] = useState("");
  const [newSpecialty, setNewSpecialty] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility
  const modalRef = useRef(null);

  const fetchData = useCallback(async () => {
    try {
      const response = await axios.get(
        `${API_URL}/specializations`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      console.log(response.data);
      setData(response.data);
      setLoading(false);
    } catch (error) {
      console.log(error.response?.data?.message || error.message);
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchData();
  }, [token, fetchData]);

  const totalPages = Math.ceil(Data.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = Data.slice(indexOfFirstItem, indexOfLastItem);

  const nextPage = () =>
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const prevPage = () => setCurrentPage((prev) => Math.max(prev - 1, 1));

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
          .delete(`${API_URL}/specialization/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((response) => {
            Swal.fire("Deleted!", response.data, "success");
            setData((prevData) => prevData.filter((spec) => spec.id !== id));
          })
          .catch((error) => {
            Swal.fire(
              "Error!",
              error.response?.data?.message || "An error occurred",
              "error"
            );
          });
      }
    });
  };

  const filteredSpecialties = Data.filter((specialty) => {
    const specialtyName = specialty.name || "";
    return specialtyName.toLowerCase().includes(searchTerm.toLowerCase());
  });

  const totalPagesFiltered = Math.ceil(
    filteredSpecialties.length / itemsPerPage
  );

  const indexOfLastItemFiltered = currentPage * itemsPerPage;
  const indexOfFirstItemFiltered = indexOfLastItemFiltered - itemsPerPage;
  const currentItemsFiltered = filteredSpecialties.slice(
    indexOfFirstItemFiltered,
    indexOfLastItemFiltered
  );

  const handleSubmit = async () => {
    try {
      const response = await axios.post(
        `${API_URL}/specialization`,
        { name: newSpecialty },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log(response.data);
      toast.success("Specialty added successfully");
      setData((prevData) => [...prevData, response.data]);
      fetchData();
      setNewSpecialty("");
      setIsModalOpen(false); // Synchronously update modal state

      // Close the modal using Bootstrap's JavaScript API
      if (modalRef.current) {
        // Bootstrap's JavaScript is loaded after mount (see BootstrapClient).
        const bootstrap = (window as any).bootstrap;
        const modalInstance = bootstrap?.Modal?.getInstance(modalRef.current);
        if (modalInstance) {
          modalInstance.hide();
        }
      }
    } catch (error) {
      console.error("Error adding specialty:", error);
      toast.error(
        error.response?.data?.message ||
          "An error occurred while adding the specialty."
      );
    }
  };
  const openModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return <
    SpecialtiesView
      closeModal={closeModal}
      currentItemsFiltered={currentItemsFiltered}
      currentPage={currentPage}
      handelDelete={handelDelete}
      handleSubmit={handleSubmit}
      indexOfFirstItem={indexOfFirstItem}
      isModalOpen={isModalOpen}
      loading={loading}
      modalRef={modalRef}
      newSpecialty={newSpecialty}
      nextPage={nextPage}
      openModal={openModal}
      prevPage={prevPage}
      searchTerm={searchTerm}
      setNewSpecialty={setNewSpecialty}
      setSearchTerm={setSearchTerm}
      totalPagesFiltered={totalPagesFiltered}
    />
  ;

}

export default Specialties;
