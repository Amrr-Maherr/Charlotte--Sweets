"use client";

import Loader from "@/components/Loader";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import AddButton from "@/components/AddButton";

type ProductsViewProps = {
  branches: any;
  currentItems: any;
  currentPage: any;
  handelAddProduct: any;
  loading: any;
  nextPage: any;
  prevPage: any;
  searchTerm: any;
  setProductBranch: any;
  setProductImage: any;
  setProductName: any;
  setSearchTerm: any;
  totalPagesFiltered: any;
};

function ProductsView({ branches, currentItems, currentPage, handelAddProduct, loading, nextPage, prevPage, searchTerm, setProductBranch, setProductImage, setProductName, setSearchTerm, totalPagesFiltered }: ProductsViewProps) {

  return (
    <>
      <Toaster />
      <section>
        <div className="container product-container h-100">
          {loading ? (
            <Loader />
          ) : (
            <>
              <div className="row product-row">
                <div className="col-xl-4 mt-5">
                  <AddButton
                    ButtonText="Add"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                  />
                </div>
                <div className="col-xl-4 mt-5">
                  <input
                    type="text"
                    className="form-control p-2 rounded text-end"
                    placeholder="Search by product name..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="col-xl-4 mt-5">
                  <h2 className="text-end" style={{ fontSize: "20px" }}>
                    Products
                  </h2>
                </div>
              </div>
              <div className="row product-row">
                {currentItems.length === 0 ? (
                  <div className="fs-2 text-danger text-center">
                    No products available
                  </div>
                ) : (
                  currentItems.map((product) => (
                    <motion.div
                      className="col-xl-4  col-12 product-col my-5  d-flex justify-content-center"
                      key={product.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.5 }}
                    >
                      <div
                        className="card product-card shadow"
                        style={{ width: "18rem" }}
                      >
                        <img
                          src={product.image || "default-image.jpg"}
                          className="card-img-top"
                          alt={product.name}
                        />
                        <div className="card-body">
                          <h5 className="card-title">{product.name}</h5>
                          <p className="card-text">
                            {product.branch.name || "No branch"}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))
                )}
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
        </div>
      </section>

      {/* Modal for adding product */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        style={{ display: "none" }}
      >
        <div className="modal-dialog modal-dialog-centered d-flex justify-content-center">
          <div className="modal-content" style={{ width: "462px" }}>
            <div className="modal-body text-end">
              <div className="form-container">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label text-end">
                    Product Name
                  </label>
                  <input
                    onChange={(event) => {
                      setProductName(event.target.value);
                    }}
                    type="text"
                    id="name"
                    className="form-control text-end"
                    autoFocus
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="address" className="form-label text-end">
                    Product Image
                  </label>
                  <input
                    onChange={(event) => {
                      setProductImage(event.target.files[0]);
                    }}
                    type="file"
                    id="address"
                    className="form-control text-end"
                  />
                </div>
                <div className="mb-3">
                  <label htmlFor="phone" className="form-label text-end">
                    Branch
                  </label>
                  <select
                    onChange={(event) => {
                      setProductBranch(event.target.value);
                    }}
                    className="form-control text-end"
                  >
                    <option value="">Choose Branch</option>
                    {branches.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="d-flex justify-content-center w-50 mx-auto">
                  <button
                    onClick={() => handelAddProduct()}
                    style={{
                      width: "230px",
                      height: "40px",
                      border: "none",
                      backgroundColor: "#A9411D",
                      borderRadius: "10px",
                      color: "white",
                    }}
                  >
                    Add Product
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Toaster />
    </>
  );
}

export default ProductsView;
