"use client";

import Loader from "@/components/Loader";
import deleteIcon from "@/assets/deleteButton.svg";
import AddButton from "@/components/AddButton";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";

type SpecialtiesViewProps = {
  closeModal: any;
  currentItemsFiltered: any;
  currentPage: any;
  handelDelete: any;
  handleSubmit: any;
  indexOfFirstItem: any;
  isModalOpen: any;
  loading: any;
  modalRef: any;
  newSpecialty: any;
  nextPage: any;
  openModal: any;
  prevPage: any;
  searchTerm: any;
  setNewSpecialty: any;
  setSearchTerm: any;
  totalPagesFiltered: any;
};

function SpecialtiesView({ closeModal, currentItemsFiltered, currentPage, handelDelete, handleSubmit, indexOfFirstItem, isModalOpen, loading, modalRef, newSpecialty, nextPage, openModal, prevPage, searchTerm, setNewSpecialty, setSearchTerm, totalPagesFiltered }: SpecialtiesViewProps) {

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

export default SpecialtiesView;
