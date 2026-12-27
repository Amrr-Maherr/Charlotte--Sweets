"use client";

import { getAuthToken } from "@/lib/auth";
import { API_URL } from "@/lib/api";

import { useEffect, useState } from "react";
import axios from "axios";
import Loader from "@/components/Loader";
import Swal from "sweetalert2";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import ProfileView from "@/features/profile/components/ProfileView";

function Profile() {
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const token = getAuthToken();
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [editedEmail, setEditedEmail] = useState("");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newPasswordConfirmation, setNewPasswordConfirmation] = useState("");
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        setProfileData(response.data.admin);
        setEditedName(response.data.admin.name);
        setEditedEmail(response.data.admin.email);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching profile:", error);
        setLoading(false);
      }
    };

    fetchProfile();
  }, [token]);

  const handleEditClick = () => {
    setIsEditing(true);
  };

  const handleCancelClick = () => {
    setIsEditing(false);
    setEditedName(profileData.name);
    setEditedEmail(profileData.email);
  };

  const handleSaveClick = async () => {
    const updateProfileEndpoint = `${API_URL}/profile`;

    try {
      const response = await axios.put(
        updateProfileEndpoint,
        {
          name: editedName,
          email: editedEmail,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Profile updated:", response.data);
      setProfileData({ ...profileData, name: editedName, email: editedEmail });
      setIsEditing(false);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Profile updated successfully!",
      });
    } catch (error) {
      console.error("Error updating profile:", error);
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Failed to update profile.",
      });
    }
  };

  const handleChangePassword = async () => {
    setIsChangingPassword(true);

    try {
      const response = await axios.post(
        `${API_URL}/change-password`,
        {
          old_password: oldPassword,
          new_password: newPassword,
          new_password_confirmation: newPasswordConfirmation,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Password changed:", response.data);
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Password changed successfully!",
      });
      setOldPassword("");
      setNewPassword("");
      setNewPasswordConfirmation("");
    } catch (error) {
      console.error("Error changing password:", error);
      Swal.fire({
        icon: "error",
        title: "Error!",
        text:
          error.response?.data?.message ||
          "Failed to change password. Please check your inputs.",
      });
    } finally {
      setIsChangingPassword(false);
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (!profileData) {
    return (
      <p style={{ textAlign: "center", padding: "20px", color: "#A9411D" }}>
        Could not load profile data.
      </p>
    );
  }

  const cardVariants: Variants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeInOut",
      },
    },
  };

  const buttonVariants = {
    hover: { scale: 1.1 },
    tap: { scale: 0.95 },
  };

  return <
    ProfileView
      cardVariants={cardVariants}
      buttonVariants={buttonVariants}
      editedEmail={editedEmail}
      editedName={editedName}
      handleCancelClick={handleCancelClick}
      handleChangePassword={handleChangePassword}
      handleEditClick={handleEditClick}
      handleSaveClick={handleSaveClick}
      isChangingPassword={isChangingPassword}
      isEditing={isEditing}
      newPassword={newPassword}
      newPasswordConfirmation={newPasswordConfirmation}
      oldPassword={oldPassword}
      profileData={profileData}
      setEditedEmail={setEditedEmail}
      setEditedName={setEditedName}
      setNewPassword={setNewPassword}
      setNewPasswordConfirmation={setNewPasswordConfirmation}
      setOldPassword={setOldPassword}
    />
  ;

}

export default Profile;
