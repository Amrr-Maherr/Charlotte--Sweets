"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";
import markerIconRetina from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

import React, { useEffect, useState, useCallback } from "react";
import "@/styles/Branches.css";
import axios from "axios";
import Loader from "@/components/Loader";
import deleteIcon from "@/assets/deleteButton.svg";
import eye from "@/assets/eye.svg";

import toast, { Toaster } from "react-hot-toast";
import AddButton from "@/components/AddButton";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import Swal from "sweetalert2"; // Import SweetAlert2
import { GeoSearchControl, OpenStreetMapProvider } from "leaflet-geosearch";
import "leaflet-geosearch/dist/geosearch.css"; // Import leaflet-geosearch styles
import BranchesView from "@/features/branches/components/BranchesView";

// Correct the problem of icons in Leaflet
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIconRetina.src,
  iconUrl: markerIcon.src,
  shadowUrl: markerShadow.src,
});

// Define reusable Button component
const CustomButton = ({ onClick, disabled, children }) => (
  <button
    className="btn mx-2"
    style={{ backgroundColor: "rgba(169, 65, 29, 1)", color: "white" }}
    onClick={onClick}
    disabled={disabled}
  >
    {children}
  </button>
);

function Branches() {
  const [branchesData, setBranchesData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [long, setLongitude] = useState<any>(null);
  const [lat, setLatitude] = useState<any>(null);
  const token = getAuthToken();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [searchTerm, setSearchTerm] = useState(""); // State for the search term

  const handleShowModal = () => {
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    // Reset form fields when closing the modal
    setName("");
    setAddress("");
    setPhone("");
    setLongitude(null);
    setLatitude(null);
  };

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${API_URL}/branches`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setBranchesData(response.data);
      console.log(response.data);
    } catch (error) {
      console.error("Error fetching branches:", error);
      toast.error(error.response?.data?.message || "Error fetching branches");
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    setTimeout(() => {
      fetchData();
    }, 100);
  }, [fetchData]);

  // Filter branch data based on the search term
  const filteredBranches = React.useMemo(() => {
    return branchesData.filter((branch) =>
      branch.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [branchesData, searchTerm]);

  // Calculate the number of pages after filtering
  const totalPages = Math.ceil(filteredBranches.length / itemsPerPage);

  // Extract items for the current page after filtering
  const currentItems = React.useMemo(() => {
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    return filteredBranches.slice(indexOfFirstItem, indexOfLastItem);
  }, [currentPage, filteredBranches, itemsPerPage]);

  // Pagination navigation
  const nextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };
  const prevPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`${API_URL}/branches/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
          })
          .then((response) => {
            Swal.fire(
              "Deleted!",
              response.data, // Display success message from the API
              "success"
            );
            setBranchesData((prevData) =>
              prevData.filter((branch) => branch.id !== id)
            ); // Update the state after deletion
            fetchData(); // Reload data after deletion
          })
          .catch((error) => {
            Swal.fire(
              "Error!",
              error.response?.data?.message ||
                "An error occurred during deletion.", // Display error message from the API or a general message
              "error"
            );
          });
      }
    });
  };

  const handleSubmit = async () => {
    try {
      // Check if all required fields are filled
      if (!name || !address || !phone || !long || !lat) {
        toast.error("Please fill in all fields.");
        return;
      }

      const data = {
        name,
        address,
        phone,
        long: String(long), // Convert longitude to string
        lat: String(lat), // Convert latitude to string
      };

      const response = await axios.post(
        `${API_URL}/branches`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      toast.success("Branch added successfully!");
      setBranchesData([...branchesData, response.data]); // Update local state
      handleCloseModal();
      fetchData(); // Reload data after adding
    } catch (error) {
      console.error("Error adding branch:", error);
      toast.error(
        error.response?.data?.message ||
          "An error occurred while adding the branch."
      );
    }
  };
  // Component to handle map clicks and reverse geocoding
  function MapEvents() {
    const map = useMap();
    useEffect(() => {
      if (map) {
        setTimeout(() => {
          map.invalidateSize();
        }, 0);
      }
    }, [map]);

    const mapEvents = useMapEvents({
      click: async (e) => {
        const { lat, lng } = e.latlng;
        setLatitude(lat);
        setLongitude(lng);

        try {
          const provider = new OpenStreetMapProvider();
          const results = await provider.search({ query: `${lat}, ${lng}` });

          if (results && results.length > 0) {
            setAddress(results[0].label);
            toast.success(
              `Location selected and address updated successfully.`
            ); // Display success toast
          } else {
            toast.error("Could not determine address for this location.");
          }
        } catch (error) {
          console.error("Reverse geocoding error:", error);
          toast.error("Error retrieving address for this location.");
        }
      },
    });
    return null;
  }

  if (loading) {
    return <Loader />;
  }

  return <
    BranchesView
      MapEvents={MapEvents}
      CustomButton={CustomButton}
      address={address}
      currentItems={currentItems}
      currentPage={currentPage}
      handleCloseModal={handleCloseModal}
      handleDelete={handleDelete}
      handleShowModal={handleShowModal}
      handleSubmit={handleSubmit}
      lat={lat}
      long={long}
      name={name}
      nextPage={nextPage}
      phone={phone}
      prevPage={prevPage}
      searchTerm={searchTerm}
      setAddress={setAddress}
      setName={setName}
      setPhone={setPhone}
      setSearchTerm={setSearchTerm}
      showModal={showModal}
      totalPages={totalPages}
    />
  ;

}
export default Branches;
