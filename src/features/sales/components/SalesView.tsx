"use client";

import Link from "next/link";
import eye from "@/assets/eye.svg";
import Loader from "@/components/Loader";
import { motion } from "framer-motion";
import DeleteIcon from "@/assets/deleteButton.svg";

type SalesViewProps = {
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

function SalesView({ currentItemsFiltered, currentPage, handleDelete, loading, nextPage, prevPage, searchTerm, setSearchTerm, totalPagesFiltered }: SalesViewProps) {

  return (
    <>
      <section>
        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="container Sales-table-container">
              <div className="row">
                <div className="col-xl-8 mt-5">
                  <h2 className="Sales-table-title text-start">Sales List</h2>
                </div>
                <div className="col-xl-4 mt-5">
                  <input
                    type="text"
                    className="form-control p-2 rounded text-start"
                    placeholder="Search by sales representative name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              <div className="row Sales-table-row">
                <div className="col-12 Sales-table-col mt-5">
                  <div className="table-responsive">
                    <table className="table Sales-table table-hover shadow">
                      <thead>
                        <tr>
                          <th scope="col">Name</th>
                          <th scope="col">Email</th>
                          <th scope="col">Phone</th>
                          <th scope="col">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {currentItemsFiltered.length === 0 ? (
                          <tr>
                            <td colSpan={4} className="text-center">
                              No sales currently available
                            </td>
                          </tr>
                        ) : (
                          currentItemsFiltered.map((sale, index) => (
                            <motion.tr
                              initial={{ opacity: 0, y: 50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 25,
                                delay: 0.1 * index,
                              }}
                              key={sale.id}
                            >
                              <td>
                                {sale.first_name} {sale.last_name}
                              </td>
                              <td>{sale.email}</td>
                              <td>{sale.phone}</td>
                              <td className="actions">
                                <Link
                                  href={`/dashboard/sales-details/${sale.id}`}
                                  className="action-icon view-icon"
                                >
                                  <div className="action-icon">
                                    <img src={eye.src} alt="" />
                                  </div>
                                </Link>
                                <div
                                  className="action-icon delete-icon"
                                  onClick={() => handleDelete(sale.id)}
                                >
                                  <img src={DeleteIcon.src} alt="Delete" />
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
    </>
  );
}

export default SalesView;
