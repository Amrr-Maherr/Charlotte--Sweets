"use client";

import Link from "next/link";
import icon from "@/assets/Icon.png";
import DeleteIcon from "@/assets/deleteButton.svg";
import Eye from "@/assets/eye.svg";
import { motion } from "framer-motion";
import Loader from "@/components/Loader";

type AdsViewProps = {
  currentItems: any;
  currentPage: any;
  handelDelete: any;
  handleAdd: any;
  indexOfFirstItem: any;
  loading: any;
  nextPage: any;
  prevPage: any;
  setImage: any;
  setTitle: any;
  totalPages: any;
};

function AdsView({ currentItems, currentPage, handelDelete, handleAdd, indexOfFirstItem, loading, nextPage, prevPage, setImage, setTitle, totalPages }: AdsViewProps) {

  return (
    <>
      {loading ? (
        <Loader />
      ) : (
        <>
          <section className="ads-section">
            <div className="container ads-container">
              <div className="row ads-row">
                <div className="col-12 ads-col">
                  <motion.div // Use motion.div here
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                    className="ads-card shadow"
                  >
                    <div className="card-content">
                      <div className="ads-card-text">
                        <p>
                          Upload your image here.
                          <strong> Important guidelines:</strong> 1200 × 800
                          pixels or 12:8 ratio. Supported format{" "}
                          <strong>.jpg or .jpeg or .png</strong>
                        </p>
                      </div>
                      <div className="ads-img-placeholder">
                        <img src={icon.src} alt="upload icon" />
                      </div>
                    </div>
                    <div className="ads-btn-container">
                      <motion.button
                        data-bs-toggle="modal"
                        data-bs-target="#exampleModal"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.8 }}
                        className="ads-upload-btn"
                      >
                        Upload image
                      </motion.button>
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div className="container">
              <div className="row">
                <div className="col-12">
                  <div className="table-responsive">
                    <table className="table table-hover text-center ads-table shadow">
                      <thead>
                        <tr>
                          <th scope="col">#</th>
                          <th scope="col">Ad Name</th>
                          <th scope="col">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentItems.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="text-center">
                              No ads available currently
                            </td>
                          </tr>
                        ) : (
                          currentItems.map((ad, index) => (
                            <motion.tr // Use motion.tr here
                              initial={{ opacity: 0, y: 50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 25,
                                delay: 0.1 * index,
                              }}
                              key={ad.id}
                            >
                              <td>{indexOfFirstItem + index + 1}</td>
                              <td>{ad.title}</td>
                              <td>
                                <div className="actions">
                                  <img
                                    src={DeleteIcon.src}
                                    alt="Delete"
                                    onClick={() => {
                                      handelDelete(ad.id);
                                    }}
                                  />
                                  <Link href={`/dashboard/add-details/${ad.id}`}>
                                    <img src={Eye.src} alt="View" />
                                  </Link>
                                </div>
                              </td>
                            </motion.tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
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
            </div>
          </section>
        </>
      )}
      {/* Ad Upload Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">
                Upload Ad
              </h1>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
            </div>

            <div className="modal-body">
              <div className="mb-3 w-100 form-group">
                <label
                  htmlFor="branchName"
                  className="form-label w-100 text-end"
                >
                  Title
                </label>
                <input
                  type="text"
                  id="branchName"
                  className="form-control text-end"
                  placeholder="Enter ad title"
                  onChange={(event) => setTitle(event.target.value)}
                />
              </div>

              <div className="mb-3 w-100 form-group">
                <label htmlFor="adImage" className="form-label w-100 text-end">
                  Ad Image
                </label>
                <input
                  type="file"
                  id="adImage"
                  className="form-control"
                  onChange={(event) => setImage(event.target.files[0])}
                />
              </div>
            </div>

            <div className="modal-footer">
              <button
                type="button"
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Close
              </button>
              <button
                onClick={handleAdd}
                type="button"
                className="btn"
                style={{ backgroundColor: "#A9411D", color: "white" }}
              >
                Submit Ad
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default AdsView;
