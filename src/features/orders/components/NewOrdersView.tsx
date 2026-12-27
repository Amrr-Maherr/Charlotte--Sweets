"use client";

import Link from "next/link";
import Eye from "@/assets/eye.svg";
import { motion } from "framer-motion";
import DatePicker from "react-datepicker";

type NewOrdersViewProps = {
  currentItems: any;
  currentPage: any;
  handleDateChange: any;
  nextPage: any;
  prevPage: any;
  selectedDate: any;
  totalPages: any;
};

function NewOrdersView({ currentItems, currentPage, handleDateChange, nextPage, prevPage, selectedDate, totalPages }: NewOrdersViewProps) {

  return (
    <>
      <div className="container new-order-container">
        <div className="row new-order-row">
          <div className="col-6 mt-5 text-start new-order-title">
            <h1>New Orders</h1>
          </div>

          {/* Delivery Date Search Input */}
          <div className="col-6 mt-3">
            <label htmlFor="deliveryDateSearch" className="form-label">
              Search by Delivery Date:
            </label>
            <DatePicker
              selected={selectedDate}
              onChange={handleDateChange}
              dateFormat="yyyy-MM-dd"
              className="form-control"
              placeholderText="Select a date"
            />
          </div>

          <div className="col-12 mt-5">
            <table className="table text-center new-order-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Order Type</th>
                  <th>Price</th>
                  <th>Delivery date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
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
                    <td>{order.order_type || "No Type"}</td>
                    <td>{order.total_price || "No Price"}</td>
                    <td>{order.delivery_date || "No Price"}</td>
                    <td>
                      <div className="actions">
                        <Link href={`/dashboard/order-details/${order.id}`}>
                          <img src={Eye.src} alt="" />
                        </Link>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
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
      </div>
    </>
  );
}

export default NewOrdersView;
