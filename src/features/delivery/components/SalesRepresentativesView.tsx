"use client";

import Link from "next/link";
import Loader from "@/components/Loader";
import Delete from "@/assets/deleteButton.svg";
import Eye from "@/assets/eye.svg";
import { motion } from "framer-motion";

type SalesRepresentativesViewProps = {
  Loading: any;
  currentItemsFiltered: any;
  currentPage: any;
  handleDelete: any;
  indexOfFirstItem: any;
  nextPage: any;
  prevPage: any;
  searchTerm: any;
  setSearchTerm: any;
  totalPagesFiltered: any;
};

function SalesRepresentativesView({ Loading, currentItemsFiltered, currentPage, handleDelete, indexOfFirstItem, nextPage, prevPage, searchTerm, setSearchTerm, totalPagesFiltered }: SalesRepresentativesViewProps) {

  return (
    <section className="sales-representatives-section">
      {Loading ? (
        <Loader />
      ) : (
        <div className="container sales-reps-table-container">
          <div className="row sales-reps-table-row">
            <div className="col-xl-8 mt-5">
              <h1 className="sales-representatives-title text-start">
                Delivery Order List
              </h1>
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
          <div className="row sales-reps-table-row">
            <div className="col-12 sales-reps-table-col mt-5">
              <table className="table sales-reps-table  table-hover shadow">
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Name</th>
                    <th scope="col">Order Count</th>
                    <th scope="col">Branch</th>
                    <th scope="col">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentItemsFiltered.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="text-center">
                        No sales representatives available.
                      </td>
                    </tr>
                  ) : (
                    currentItemsFiltered.map((rep, index) => (
                      <motion.tr // Use motion.tr here
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          type: "spring",
                          stiffness: 100,
                          damping: 25,
                          delay: 0.1 * index,
                        }}
                        key={rep.id}
                        className="sales-reps-table-row"
                      >
                        <td>{indexOfFirstItem + index + 1}</td>
                        <td>
                          {rep.first_name} {rep.last_name}
                        </td>
                        <td>{rep.orders_count}</td>
                        <td>{rep.branch.name}</td>
                        <td>
                          <div className="actions">
                            <Link
                              href={`/dashboard/sales-representatives-details/${rep.id}`}
                              style={{ textDecoration: "none" }}
                            >
                              <img src={Eye.src} alt="" />
                            </Link>
                            <img
                              src={Delete.src}
                              alt="Delete"
                              onClick={() => handleDelete(rep.id)} // Connect the delete function here
                            />
                          </div>
                        </td>
                      </motion.tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pagination Buttons */}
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
      )}
    </section>
  );
}

export default SalesRepresentativesView;
