"use client";

import Link from "next/link";
import markerIconRetina from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import deleteIcon from "@/assets/deleteButton.svg";
import eye from "@/assets/eye.svg";
import { motion } from "framer-motion";
import toast, { Toaster } from "react-hot-toast";
import AddButton from "@/components/AddButton";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";

type BranchesViewProps = {
  CustomButton: any;
  MapEvents: any;
  address: any;
  currentItems: any;
  currentPage: any;
  handleCloseModal: any;
  handleDelete: any;
  handleShowModal: any;
  handleSubmit: any;
  lat: any;
  long: any;
  name: any;
  nextPage: any;
  phone: any;
  prevPage: any;
  searchTerm: any;
  setAddress: any;
  setName: any;
  setPhone: any;
  setSearchTerm: any;
  showModal: any;
  totalPages: any;
};

function BranchesView({ CustomButton, MapEvents, address, currentItems, currentPage, handleCloseModal, handleDelete, handleShowModal, handleSubmit, lat, long, name, nextPage, phone, prevPage, searchTerm, setAddress, setName, setPhone, setSearchTerm, showModal, totalPages }: BranchesViewProps) {

  return (
    <>
      <div className="branches-component">
        <section className="branches-section h-100">
          <div className="container">
            <div className="row">
              <div className="col-xl-4 mt-5">
                <h1 className="branches-title text-start">Branches</h1>
              </div>
              <div className="col-xl-4 mt-5">
                <input
                  type="text"
                  className="form-control p-2 rounded"
                  placeholder="Search by branch name..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="col-xl-4 mt-5 text-end">
                <AddButton ButtonText="Add Branch" onClick={handleShowModal} />
              </div>
            </div>
            <div className="row">
              <div className="col-12 mt-5">
                <table className="table branches-table table-hover shadow">
                  <thead>
                    <tr>
                      <th scope="col">Branch Name</th>
                      <th scope="col">Address</th>
                      <th scope="col">Branch Manager</th>
                      <th scope="col">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="branches-table-body">
                    {currentItems.length === 0 ? (
                      <tr>
                        <td colSpan={4} style={{ textAlign: "center" }}>
                          No Branches to be displayed
                        </td>
                      </tr>
                    ) : (
                      currentItems.map((branch, index) => (
                        <motion.tr
                          initial={{ opacity: 0, y: 50 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            type: "spring",
                            stiffness: 100,
                            damping: 25,
                            delay: 0.1 * index,
                          }} // Bounce animation with delay based on row order
                          key={branch.id}
                          className="branches-table-row"
                        >
                          <td>{branch.name.slice(0, 10)}...</td>
                          <td>{branch.address.slice(0, 10)}...</td>
                          <td>
                            {branch.manager
                              ? `${branch.manager.first_name} ${branch.manager.last_name}`
                              : "No Manager"}
                          </td>
                          <td className="actions">
                            <Link
                              href={`/dashboard/branch-details/${branch.id}`}
                              className="action-icon view-icon"
                            >
                              <motion.div
                                whileHover={{ scale: 1.3 }}
                                whileTap={{ scale: 0.8 }}
                              >
                                <img src={eye.src} alt="View Details" />
                              </motion.div>
                            </Link>
                            <motion.div
                              onClick={() => {
                                handleDelete(branch.id);
                              }}
                              whileHover={{ scale: 1.3 }}
                              whileTap={{ scale: 0.8 }}
                              className="action-icon delete-icon"
                            >
                              <img src={deleteIcon.src} alt="Delete" />
                            </motion.div>
                          </td>
                        </motion.tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
            {/* Pagination */}
            <div className="d-flex justify-content-center">
              <CustomButton
                onClick={nextPage}
                disabled={currentPage === totalPages}
              >
                Next
              </CustomButton>
              <span className="align-self-center">
                Page {currentPage} of {totalPages}
              </span>
              <CustomButton onClick={prevPage} disabled={currentPage === 1}>
                Previous
              </CustomButton>
            </div>
          </div>
        </section>
        <Toaster />
      </div>
      <div
        className={`modal fade ${showModal ? "show" : ""}`}
        id="exampleModal"
        tabIndex={-1}
        aria-labelledby="exampleModalLabel"
        aria-hidden={!showModal}
        style={{ display: showModal ? "block" : "none" }}
      >
        <div className="modal-dialog modal-dialog-centered d-flex justify-content-center">
          <div className="modal-content" style={{ width: "462px" }}>
            <div className="modal-header">
              <h5 className="modal-title" id="exampleModalLabel">
                Add New Branch
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={handleCloseModal}
              ></button>
            </div>
            <div className="modal-body text-end">
              <div className="map-container mb-3">
                <div className="map" style={{ height: "300px", width: "100%" }}>
                  {/* Leaflet Map */}
                  <MapContainer
                    center={[24.4539, 54.3773]}
                    zoom={10}
                    style={{ height: "300px", width: "100%" }}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    <MapEvents />
                    {lat !== null && long !== null && (
                      <Marker position={[lat, long]}></Marker>
                    )}
                  </MapContainer>
                </div>
                {lat && long && (
                  <div className="mt-2">
                    <p>Latitude: {lat}</p>
                    <p>Longitude: {long}</p>
                  </div>
                )}
              </div>
              <div className="form-container">
                <div className="mb-3">
                  <label htmlFor="name" className="form-label text-start w-100">
                    Name
                  </label>
                  <input
                    placeholder="Enter branch name..."
                    type="text"
                    id="name"
                    className="form-control text-start"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required // Make the field required
                  />
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="address"
                    className="form-label text-start w-100"
                  >
                    Address
                  </label>
                  <input
                    placeholder="Enter branch address..."
                    type="text"
                    id="address"
                    className="form-control text-start"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required // Make the field required
                  />
                </div>
                <div className="mb-3">
                  <label
                    htmlFor="phone"
                    className="form-label text-start w-100"
                  >
                    Phone Number
                  </label>
                  <input
                    placeholder="Enter branch phone number..."
                    type="text"
                    id="phone"
                    className="form-control text-start"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required // Make the field required
                  />
                </div>
                <div className="d-flex justify-content-center  w-50 mx-auto">
                  <button
                    style={{
                      width: "230px",
                      height: "40px",
                      border: "none",
                      backgroundColor: "#A9411D",
                      borderRadius: "10px",
                      color: "#FFFBFB",
                    }}
                    onClick={handleSubmit}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BranchesView;
