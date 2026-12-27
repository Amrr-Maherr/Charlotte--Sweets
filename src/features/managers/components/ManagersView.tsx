"use client";

import Link from "next/link";
import Loader from "@/components/Loader";
import deleteIcon from "@/assets/deleteButton.svg";
import eye from "@/assets/eye.svg";
import { Toaster } from "react-hot-toast";
import { motion } from "framer-motion";

type ManagersViewProps = {
  currentItemsFiltered: any;
  currentPage: any;
  handleDelete: any;
  loading: any;
  nextPage: any;
  prevPage: any;
  searchTerm: any;
  setSearchTerm: any;
  totalPagesFiltered: any;
};

function ManagersView({ currentItemsFiltered, currentPage, handleDelete, loading, nextPage, prevPage, searchTerm, setSearchTerm, totalPagesFiltered }: ManagersViewProps) {

  return (
    <>
      <section>
        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="container Managers-table-container vh-100">
              <div className="row Managers-table-row">
                <div className="col-6 mt-5">
                  <h1 className="Managers-title text-start">Managers</h1>
                </div>
                <div className="col-6 mt-5">
                  <input
                    type="text"
                    className="form-control p-2 rounded"
                    placeholder="Search by manager name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="col-xl-4 mt-5"></div>
              </div>
              <div className="row Managers-table-row">
                <div className="col-12 Managers-table-col mt-5">
                  <table className="table Managers-table table-hover shadow">
                    <thead>
                      <tr>
                        <th scope="col">Name</th>
                        <th scope="col">Branch</th>
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItemsFiltered.length === 0 ? (
                        <>
                          <tr>
                            <td colSpan={3} className="text-center">
                              No managers available
                            </td>
                          </tr>
                        </>
                      ) : (
                        <>
                          {currentItemsFiltered.map((manager, index) => (
                            <motion.tr // Use motion.tr here
                              initial={{ opacity: 0, y: 50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 25,
                                delay: 0.1 * index,
                              }} // Bounce animation with delay based on row order
                              key={manager.id}
                            >
                              <td>
                                {manager.first_name} {manager.last_name}
                              </td>
                              <td>{manager.branch.name}</td>
                              <td className="actions">
                                <Link
                                  href={`/dashboard/manager-details/${manager.id}`}
                                  className="action-icon view-icon"
                                >
                                  <div className="action-icon">
                                    <img src={eye.src} alt="View" />
                                  </div>
                                </Link>
                                <motion.div
                                  onClick={() => {
                                    handleDelete(manager.id);
                                  }}
                                  whileHover={{ scale: 1.3 }}
                                  whileTap={{ scale: 0.8 }}
                                  className="action-icon delete-icon"
                                >
                                  <img src={deleteIcon.src} alt="Delete" />
                                </motion.div>
                              </td>
                            </motion.tr> // Closing motion.tr here
                          ))}
                        </>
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
            </div>
          </>
        )}
      </section>
      <Toaster />
    </>
  );
}

export default ManagersView;
