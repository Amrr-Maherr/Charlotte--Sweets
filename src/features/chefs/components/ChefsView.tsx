"use client";

import Link from "next/link";
import Loader from "@/components/Loader";
import see from "@/assets/eye.svg";
import del from "@/assets/deleteButton.svg";
import { motion } from "framer-motion";

type ChefsViewProps = {
  currentItemsFiltered: any;
  currentPage: any;
  data: any;
  handleDelete: any;
  loading: any;
  nextPage: any;
  prevPage: any;
  searchTerm: any;
  setSearchTerm: any;
  totalPagesFiltered: any;
};

function ChefsView({ currentItemsFiltered, currentPage, data, handleDelete, loading, nextPage, prevPage, searchTerm, setSearchTerm, totalPagesFiltered }: ChefsViewProps) {

  return (
    <>
      <section>
        {loading ? (
          <Loader />
        ) : (
          <>
            {/* Use fragment here */}
            <div
              className="container chef-container"
              style={{ direction: "rtl" }}
            >
              <div className="row chef-row">
                <div className="col-xl-4 mt-5">
                  <input
                    type="text"
                    className="form-control p-2 rounded text-start"
                    placeholder="Search by chef name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="col-xl-8 mt-5">
                  <h1 className="chef-title text-start">Chefs</h1>
                </div>
              </div>
              <div className="row chef-row">
                <div className="col-12 chef-col mt-5">
                  <table className="table chef-table table-hover shadow">
                    <thead>
                      <tr>
                        <th scope="col">Actions</th>
                        <th scope="col">Order Count</th>
                        <th scope="col">Branch</th>
                        <th scope="col">Name</th>
                      </tr>
                    </thead>
                    <tbody>
                      {currentItemsFiltered.length === 0 ? (
                        <>
                          <tr>
                            <td colSpan={4} className="chef-no-data">
                              No chefs available
                            </td>
                          </tr>
                        </>
                      ) : (
                        <>
                          {/* And use fragment here */}
                          {currentItemsFiltered.map((chef, index) => (
                            <motion.tr // Use motion.tr here
                              initial={{ opacity: 0, y: 50 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{
                                type: "spring",
                                stiffness: 100,
                                damping: 25,
                                delay: 0.1 * index,
                              }} // Bounce animation with delay based on row order
                              key={chef.id}
                            >
                              <td className="actions">
                                <div
                                  className="delete-icon"
                                  onClick={() => handleDelete(chef.id)}
                                >
                                  <img src={del.src} alt="Delete" />
                                </div>
                                <Link href={`/dashboard/chef-details/${chef.id}`}>
                                  <div className="seeIcon">
                                    <img src={see.src} alt="View" />
                                  </div>
                                </Link>
                              </td>
                              <td className="chef-phone">
                                {chef.orders_count}
                              </td>
                              <td className="chef-branch">
                                {chef.branch.name}
                              </td>
                              <td className="chef-name">
                                {chef.first_name} {chef.last_name}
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

export default ChefsView;
