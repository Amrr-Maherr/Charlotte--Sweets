"use client";

import Link from "next/link";
import Loader from "@/components/Loader";
import eye from "@/assets/eye.svg";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";

type RejectedOrdersViewProps = {
  currentItems: any;
  currentPage: any;
  handleDateChange: any;
  loading: any;
  nextPage: any;
  prevPage: any;
  selectedDate: any;
  totalPages: any;
};

function RejectedOrdersView({ currentItems, currentPage, handleDateChange, loading, nextPage, prevPage, selectedDate, totalPages }: RejectedOrdersViewProps) {

  return (
    <>
      <section>
        {loading ? (
          <Loader />
        ) : (
          <>
            <div className="container Managers-table-container vh-100">
              <div className="row Managers-table-row d-flex align-items-center">
                <div className="col-6 mt-5">
                  <h1 className="Managers-title text-start">Rejected Orders</h1>
                </div>
                <div className="col-6 mt-3">
                  <label htmlFor="rejectionDateSearch" className="form-label">
                    Search by Rejection Date:
                  </label>
                  <DatePicker
                    selected={selectedDate}
                    onChange={handleDateChange}
                    dateFormat="yyyy-MM-dd"
                    className="form-control"
                    placeholderText="Select rejection date"
                  />
                </div>
              </div>
              <div className="row Managers-table-row">
                <div className="col-12 Managers-table-col mt-5">
                  <table className="table Managers-table table-hover shadow">
                    <thead>
                      <tr>
                        <th scope="col">Order ID</th>
                        <th scope="col">Order type</th>
                        <th scope="col">Delivery date</th>
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItems.length === 0 ? (
                        <>
                          <tr>
                            <td colSpan={12} className="text-center">
                              No rejected orders currently match your search
                            </td>
                          </tr>
                        </>
                      ) : (
                        <>
                          {currentItems.map((order, index) => (
                            <motion.tr
                              initial={{ opacity: 0, y: 50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 25,
                                delay: 0.1 * index,
                              }}
                              key={order.id}
                            >
                              <td>{order.id}</td>
                              <td>{order.order_type || "No order type"}</td>
                              <td>{order.delivery_date || "No order type"}</td>
                              <td className="actions">
                                <Link
                                  href={`/dashboard/order-details/${order.id}`}
                                  className="action-icon view-icon"
                                >
                                  <div className="action-icon">
                                    <img src={eye.src} alt="View" />
                                  </div>
                                </Link>
                              </td>
                            </motion.tr>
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

export default RejectedOrdersView;
