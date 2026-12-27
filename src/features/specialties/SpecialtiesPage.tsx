"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import axios from "axios";
import { useEffect, useState, useCallback, useRef } from "react";
import "@/styles/Specialties.css";
import Loader from "@/components/Loader";
import deleteIcon from "@/assets/deleteButton.svg";
import AddButton from "@/components/AddButton";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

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

  return (
    <section className="specialties-section">
      <Toaster />
      <div className="container">
        {loading ? (
          <>
            <Loader />
          </>
        ) : (
          <>
            <div className="row">
              <div className="col-xl-4 mt-5">
                <h3 className="section-title text-start">Specialties</h3>
              </div>
              <div className="col-xl-4 mt-5">
                <input
                  type="text"
                  className="form-control p-2 rounded text-end"
                  placeholder="Search by specialty name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-xl-4 mt-5 text-end">
                <AddButton
                  ButtonText="Add"
                  onClick={openModal} // Open the modal using state
                />
              </div>
            </div>
            <div className="row">
              <div className="col-12 mt-5">
                <table className="table specialties-table table-hover text-center shadow">
                  <thead>
                    <tr>
                      <th scope="col" className="table-header">
                        #
                      </th>
                      <th scope="col" className="table-header">
                        Specialty
                      </th>
                      <th scope="col" className="table-header">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentItemsFiltered.length === 0 ? (
                      <tr className="no-data-row">
                        <td colSpan={3} className="no-data-message">
                          No data to display
                        </td>
                      </tr>
                    ) : (
                      currentItemsFiltered.map((ele, index) => (
                        <motion.tr
                          initial={{ opacity: 0, y: 50 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 100,
                            damping: 25,
                            delay: 0.1 * index,
                          }}
                          key={ele.id}
                          className="specialty-row"
                        >
                          <td className="specialty-id">
                            {indexOfFirstItem + index + 1}
                          </td>
                          <td className="specialty-name">{ele.name}</td>
                          <td className="actions-cell">
                            <div
                              className="deleteIcon"
                              onClick={() => {
                                handelDelete(ele.id);
                              }}
                            >
                              <img src={deleteIcon.src} alt="Delete" />
                            </div>
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="d-flex justify-content-center">
              <button
                style={{
                  backgroundColor: "rgba(169, 65, 29, 1)",
                  color: "white",
                }}
                className="btn mx-2"
                onClick={prevPage}
                disabled={currentPage === 1}
              >
                Previous
              </button>
              <span className="align-self-center">
                Page {currentPage} of {totalPagesFiltered}
              </span>
              <button
                className="btn mx-2"
                style={{
                  backgroundColor: "rgba(169, 65, 29, 1)",
                  color: "white",
                }}
                onClick={nextPage}
                disabled={currentPage === totalPagesFiltered}
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>

      <div
        className={`modal fade ${isModalOpen ? "show" : ""}`}
        id="addSpecialtyModal"
        tabIndex={-1}
        aria-labelledby="addSpecialtyModalLabel"
        aria-hidden="true"
        ref={modalRef}
        style={{ display: isModalOpen ? "block" : "none" }}
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title" id="addSpecialtyModalLabel">
                Add New Specialty
              </h5>
              <button
                type="button"
                className="btn-close"
                onClick={closeModal}
                aria-label="Close"
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label
                  htmlFor="specialtyName"
                  className="form-label text-start w-100"
                >
                  Specialty Name
                </label>
                <input
                  type="text"
                  className="form-control text-start"
                  id="specialtyName"
                  placeholder="Enter specialty name"
                  value={newSpecialty}
                  onChange={(e) => setNewSpecialty(e.target.value)}
                />
              </div>
            </div>
            <div className="modal-footer d-flex justify-content-start">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={closeModal}
              >
                Close
              </button>
              <button
                style={{
                  backgroundColor: "rgba(169, 65, 29, 1)",
                  color: "white",
                }}
                type="button"
                className="btn"
                onClick={handleSubmit}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Specialties;
