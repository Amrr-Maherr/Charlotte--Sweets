"use client";

import deleteButton from "@/assets/deleteButton.svg";
import Loader from "@/components/Loader";
import AddButton from "@/components/AddButton";
import toast, { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";

type FlowersViewProps = {
  branches: any;
  currentItems: any;
  currentPage: any;
  data: any;
  handelAdd: any;
  handelDelete: any;
  handleCloseModal: any;
  handleShowModal: any;
  loading: any;
  nextPage: any;
  prevPage: any;
  searchTerm: any;
  setRoseBranch: any;
  setRoseTitle: any;
  setSearchTerm: any;
  totalPages: any;
};

function FlowersView({ branches, currentItems, currentPage, data, handelAdd, handelDelete, handleCloseModal, handleShowModal, loading, nextPage, prevPage, searchTerm, setRoseBranch, setRoseTitle, setSearchTerm, totalPages }: FlowersViewProps) {

  return (
    <>
      <Toaster />
      <section>
        <div className="container Roses-container">
          {loading ? (
            <>
              <Loader />
            </>
          ) : (
            <>
              <div className="row my-3">
                <div className="col-xl-4 mt-5">
                  <AddButton ButtonText="Add" onClick={handleShowModal} />
                </div>
                <div className="col-xl-4 mt-5">
                  <input
                    type="text"
                    className="form-control p-2 rounded text-end"
                    placeholder="Search by type..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="col-xl-4 mt-5">
                  <h1
                    className="Roses-title text-end"
                    style={{ fontSize: "20px" }}
                  >
                    Roses
                  </h1>
                </div>
              </div>
              <div className="row">
                <div className="col-12 mt-5 Roses-table-col">
                  <table className="table table-hover text-center Roses-table shadow">
                    <thead>
                      <tr>
                        <th scope="col">Actions</th>
                        <th scope="col">Branch</th>
                        <th scope="col">Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems.length === 0 ? (
                        <tr>
                          <td colSpan={3} className="no-data-message">
                            No data to display
                          </td>
                        </tr>
                      ) : (
                        currentItems.map((ele, index) => (
                          <motion.tr // Use motion.tr here
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              type: "spring",
                              stiffness: 100,
                              damping: 25,
                              delay: 0.1 * index,
                            }}
                            key={ele.id}
                          >
                            <td className="actions">
                              <div
                                className="delete-icon"
                                onClick={() => {
                                  handelDelete(ele.id);
                                }}
                              >
                                <img
                                  src={deleteButton.src}
                                  alt="Delete"
                                  className="roses-delete-icon"
                                />
                              </div>
                            </td>
                            <td>{ele.branch.name}</td>
                            <td>{ele.type}</td>
                          </motion.tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Pagination */}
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
                  Page {currentPage} of {totalPages}
                </span>
                <button
                  className="btn mx-2"
                  style={{
                    backgroundColor: "rgba(169, 65, 29, 1)",
                    color: "white",
                  }}
                  onClick={nextPage}
                  disabled={currentPage === totalPages}
                >
                  Next
                </button>
              </div>
            </>
          )}
        </div>

        {/* Modal */}
        <div
          className={`modal fade`}
          id="addRoseModal"
          tabIndex={-1}
          aria-labelledby="addRoseModalLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title" id="addRoseModalLabel">
                  Add New Rose
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                  onClick={handleCloseModal}
                ></button>
              </div>
              <div className="modal-body">
                {/* Form */}
                <form>
                  <div className="mb-3">
                    <label
                      htmlFor="branchName"
                      className="form-label w-100 text-end"
                    >
                      Branch Name
                    </label>
                    <select
                      className="form-select"
                      id="branchName"
                      onChange={(event) => {
                        setRoseBranch(event.target.value);
                      }}
                    >
                      <option value="">Choose Branch</option>
                      {branches.map((branch) => (
                        <option
                          className="text-end"
                          key={branch.id}
                          value={branch.id}
                        >
                          {branch.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="mb-3">
                    <label
                      htmlFor="roseType"
                      className="form-label w-100 text-end"
                    >
                      Rose Type
                    </label>
                    <input
                      onChange={(event) => {
                        setRoseTitle(event.target.value);
                      }}
                      type="text"
                      className="form-control text-end"
                      id="roseType"
                      placeholder="Enter rose type"
                    />
                  </div>
                </form>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                  onClick={handleCloseModal}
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
                  onClick={() => {
                    handelAdd();
                  }}
                >
                  Save
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default FlowersView;
