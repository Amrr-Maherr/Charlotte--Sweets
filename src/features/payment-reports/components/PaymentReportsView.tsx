"use client";

import DatePicker from "react-datepicker";
import { motion } from "framer-motion";

type PaymentReportsViewProps = {
  DeliveryData: any;
  cardVariants: any;
  error: any;
  getFieldLabel: any;
  getFieldValue: any;
  handleCheckboxChange: any;
  handleDateChange: any;
  handleDeliveryChange: any;
  handleSubmit: any;
  isChecked: any;
  loading: any;
  ordersData: any;
  reportData: any;
  selectedDate: any;
  selectedDelivery: any;
};

function PaymentReportsView({ DeliveryData, cardVariants, error, getFieldLabel, getFieldValue, handleCheckboxChange, handleDateChange, handleDeliveryChange, handleSubmit, isChecked, loading, ordersData, reportData, selectedDate, selectedDelivery }: PaymentReportsViewProps) {

  return (
    <>
      <section className="mt-5">
        <div className="container">
          <div className="card shadow">
            <div className="card-header">
              <h4 className="mb-0">Payment Reports</h4>
            </div>
            <div className="card-body">
              {error && <div className="alert alert-danger">{error}</div>}

              <div className="mb-3">
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label htmlFor="deliverySelect" className="form-label">
                      Select Delivery:
                    </label>
                    <select
                      className="form-select"
                      id="deliverySelect"
                      value={selectedDelivery}
                      onChange={handleDeliveryChange}
                      aria-label="Select Delivery"
                      disabled={loading}
                    >
                      <option value="">-- Select Delivery --</option>
                      {DeliveryData.map((ele) => (
                        <option key={ele.id} value={ele.id}>
                          {ele.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="col-md-6 mb-3  d-flex align-items-center justify-content-center">
                    <label htmlFor="datePicker" className="form-label mx-2">
                      Select Date:
                    </label>
                    <DatePicker
                      id="datePicker"
                      selected={selectedDate}
                      onChange={handleDateChange}
                      dateFormat="yyyy-MM-dd"
                      className="form-control"
                      placeholderText="Select a date"
                      disabled={loading}
                    />
                  </div>
                </div>
                <button
                  style={{
                    backgroundColor: "rgba(169, 65, 29, 1)",
                    color: "white",
                  }}
                  className="btn"
                  onClick={handleSubmit}
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <span
                        className="spinner-border spinner-border-sm"
                        role="status"
                        aria-hidden="true"
                      ></span>
                      Loading...
                    </>
                  ) : (
                    "Get Report"
                  )}
                </button>
              </div>
            </div>
          </div>

          {reportData && (
            <motion.div
              className="mt-3"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="card shadow">
                <div className="card-body">
                  <h5 className="card-title">Report Data:</h5>
                  <table className="table table-striped">
                    <thead>
                      <tr>
                        <th>Field</th>
                        <th>Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {Object.entries(reportData)
                        .filter(
                          ([key, value]) =>
                            key !== "is completed" && key !== "orders"
                        )
                        .map(([key, value]) => (
                          <tr key={key}>
                            <td>{getFieldLabel(key)}</td>
                            <td>{getFieldValue(key)}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                  <div className="form-check">
                    <input
                      className="form-check-input"
                      type="checkbox"
                      id="reportCheckbox"
                      checked={isChecked}
                      onChange={handleCheckboxChange}
                      disabled={loading} // Disable the checkbox while loading
                    />
                    <label
                      className="form-check-label"
                      htmlFor="reportCheckbox"
                    >
                      Mark as Completed
                    </label>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
          <motion.div
            className="mt-3"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">Orders Data:</h5>
                <table className="table table-striped text-center">
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Total Price</th>
                      <th>Deposit</th>
                      <th>Remaining</th>
                      <th>Type</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ordersData.length > 0 ? (
                      ordersData.map((order) => {
                        // Calculate remaining if not available
                        const remaining = order.total_price - order.deposit;

                        return (
                          <tr key={order.id}>
                            <td>{order.id}</td>
                            <td>{order.total_price || "N/A"}</td>
                            <td>{order.deposit || "N/A"}</td>
                            <td>{remaining || "N/A"}</td>
                            <td>{order.payment_method || "N/A"}</td>
                          </tr>
                        );
                      })
                    ) : (
                      <tr>
                        <td colSpan={12} className="text-center">
                          No orders found for this delivery and date.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default PaymentReportsView;
