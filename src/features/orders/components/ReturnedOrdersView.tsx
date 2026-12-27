"use client";

import Link from "next/link";
import Loader from "@/components/Loader";
import { motion } from "framer-motion";
import eye from "@/assets/eye.svg";

type ReturnedOrdersViewProps = {
  currentItems: any;
  currentPage: any;
  fromDate: any;
  loading: any;
  nextPage: any;
  prevPage: any;
  setCurrentPage: any;
  setFromDate: any;
  setToDate: any;
  toDate: any;
  totalPages: any;
};

function ReturnedOrdersView({ currentItems, currentPage, fromDate, loading, nextPage, prevPage, setCurrentPage, setFromDate, setToDate, toDate, totalPages }: ReturnedOrdersViewProps) {

  return (
    <>
      <section>
        <div className="container">
          <div className="row">
            <div className="col-xl-12 mt-5 d-flex align-items-center justify-content-between">
              <h1 className="Managers-title text-start">Returned Orders</h1>
              <div className="d-flex align-items-center">
                <div className="mx-2">
                  <label htmlFor="fromDate">From:</label>
                  <input
                    type="date"
                    id="fromDate"
                    className="form-control form-control-sm"
                    value={fromDate}
                    onChange={(e) => {
                      setCurrentPage(1);
                      setFromDate(e.target.value);
                    }}
                  />
                </div>
                <div className="mx-2">
                  <label htmlFor="toDate">To:</label>
                  <input
                    type="date"
                    id="toDate"
                    className="form-control form-control-sm"
                    value={toDate}
                    onChange={(e) => {
                      setCurrentPage(1);
                      setToDate(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="container Managers-table-container vh-100">
              {" "}
              {/* Use the same Class */}
              <div className="row Managers-table-row"></div>
              <div className="row Managers-table-row">
                <div className="col-12 Managers-table-col mt-5">
                  <table className="table Managers-table table-hover shadow">
                    {" "}
                    {/* Use the same Classes */}
                    <thead>
                      <tr>
                        <th scope="col">Order ID</th>
                        <th scope="col">Order type</th> {/* Example column */}
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems.length === 0 ? (
                        <>
                          <tr>
                            <td colSpan={3} className="text-center">
                              No returned orders currently
                            </td>
                          </tr>
                        </>
                      ) : (
                        <>
                          {currentItems.map((order, index) => (
                            <motion.tr // Use motion.tr here
                              initial={{ opacity: 0, y: 50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 25,
                                delay: 0.1 * index,
                              }} // Bounce motion with delay based on row order
                              key={order.id}
                            >
                              {/* Modify here based on API fields */}
                              <td>{order.id}</td>
                              <td>
                                {order.Order_type || "Not specified"}
                              </td>{" "}
                              <td className="actions">
                                <Link
                                  href={`/dashboard/order-details/${order.id}`} // Suitable link
                                  className="action-icon view-icon"
                                >
                                  <div className="action-icon">
                                    <img src={eye.src} alt="View" />
                                  </div>
                                </Link>
                              </td>
                            </motion.tr> // And close motion.tr here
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
          </>
        )}
      </section>
    </>
  );
}

export default ReturnedOrdersView;
