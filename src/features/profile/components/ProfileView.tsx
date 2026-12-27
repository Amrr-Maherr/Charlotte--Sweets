"use client";

import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

type ProfileViewProps = {
  cardVariants: any;
  buttonVariants: any;
  editedEmail: any;
  editedName: any;
  handleCancelClick: any;
  handleChangePassword: any;
  handleEditClick: any;
  handleSaveClick: any;
  isChangingPassword: any;
  isEditing: any;
  newPassword: any;
  newPasswordConfirmation: any;
  oldPassword: any;
  profileData: any;
  setEditedEmail: any;
  setEditedName: any;
  setNewPassword: any;
  setNewPasswordConfirmation: any;
  setOldPassword: any;
};

function ProfileView({ cardVariants, buttonVariants, editedEmail, editedName, handleCancelClick, handleChangePassword, handleEditClick, handleSaveClick, isChangingPassword, isEditing, newPassword, newPasswordConfirmation, oldPassword, profileData, setEditedEmail, setEditedName, setNewPassword, setNewPasswordConfirmation, setOldPassword }: ProfileViewProps) {

  return (
    <>
      <motion.div
        style={{
          maxWidth: "600px",
          margin: "20px auto",
          padding: "30px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          backgroundColor: "#f9f9f9",
          fontFamily: "Arial, sans-serif",
          color: "#333",
        }}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
      >
        <h1
          style={{
            fontSize: "2em",
            fontWeight: "bold",
            marginBottom: "20px",
            color: "#A9411D",
            textAlign: "center",
          }}
        >
          Profile
        </h1>

        {isEditing ? (
          <>
            <div className="mb-3">
              <label htmlFor="name" className="form-label">
                Name:
              </label>
              <input
                type="text"
                className="form-control"
                id="name"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
              />
            </div>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">
                Email:
              </label>
              <input
                type="email"
                className="form-control"
                id="email"
                value={editedEmail}
                onChange={(e) => setEditedEmail(e.target.value)}
              />
            </div>
            <div style={{ textAlign: "center" }}>
              <motion.button
                style={{
                  backgroundColor: "#A9411D",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "8px 15px",
                  cursor: "pointer",
                  marginRight: "10px",
                }}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                onClick={handleSaveClick}
              >
                Save
              </motion.button>
              <motion.button
                style={{
                  backgroundColor: "#ccc",
                  color: "#333",
                  border: "none",
                  borderRadius: "5px",
                  padding: "8px 15px",
                  cursor: "pointer",
                }}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                onClick={handleCancelClick}
              >
                Cancel
              </motion.button>
            </div>
          </>
        ) : (
          <>
            <p
              style={{
                fontSize: "1.1em",
                lineHeight: "1.6",
                marginBottom: "10px",
              }}
            >
              <strong style={{ fontWeight: "bold", color: "#555" }}>
                Name:
              </strong>{" "}
              {profileData.name}
            </p>

            <p
              style={{
                fontSize: "1.1em",
                lineHeight: "1.6",
                marginBottom: "10px",
              }}
            >
              <strong style={{ fontWeight: "bold", color: "#555" }}>
                Email:
              </strong>{" "}
              {profileData.email}
            </p>

            <p
              style={{
                fontSize: "1em",
                lineHeight: "1.4",
                marginBottom: "8px",
                color: "#777",
              }}
            >
              <strong style={{ fontWeight: "bold", color: "#555" }}>
                Created At:
              </strong>{" "}
              {profileData.created_at}
            </p>

            <p
              style={{
                fontSize: "1em",
                lineHeight: "1.4",
                color: "#777",
                marginBottom: 0,
              }}
            >
              <strong style={{ fontWeight: "bold", color: "#555" }}>
                Updated At:
              </strong>{" "}
              {profileData.updated_at}
            </p>

            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <motion.button
                style={{
                  backgroundColor: "#A9411D",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "8px 15px",
                  cursor: "pointer",
                }}
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                onClick={handleEditClick}
              >
                Edit Profile
              </motion.button>
            </div>
          </>
        )}
      </motion.div>

      {/* Password Change Form */}
      <motion.div
        style={{
          maxWidth: "600px",
          margin: "20px auto",
          padding: "30px",
          border: "1px solid #ddd",
          borderRadius: "10px",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          backgroundColor: "#f9f9f9",
          fontFamily: "Arial, sans-serif",
          color: "#333",
        }}
        variants={cardVariants}
        initial="hidden"
        animate="visible"
      >
        <h2
          style={{
            fontSize: "1.5em",
            fontWeight: "bold",
            marginBottom: "20px",
            color: "#A9411D",
            textAlign: "center",
          }}
        >
          Change Password
        </h2>

        <div className="mb-3">
          <label htmlFor="oldPassword" className="form-label">
            Old Password:
          </label>
          <input
            type="password"
            className="form-control"
            id="oldPassword"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="newPassword" className="form-label">
            New Password:
          </label>
          <input
            type="password"
            className="form-control"
            id="newPassword"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="confirmPassword" className="form-label">
            Confirm New Password:
          </label>
          <input
            type="password"
            className="form-control"
            id="confirmPassword"
            value={newPasswordConfirmation}
            onChange={(e) => setNewPasswordConfirmation(e.target.value)}
          />
        </div>

        <div style={{ textAlign: "center" }}>
          <motion.button
            style={{
              backgroundColor: "#A9411D",
              color: "white",
              border: "none",
              borderRadius: "5px",
              padding: "8px 15px",
              cursor: "pointer",
            }}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            onClick={handleChangePassword}
            disabled={isChangingPassword}
          >
            {isChangingPassword ? "Changing..." : "Change Password"}
          </motion.button>
        </div>
      </motion.div>
    </>
  );
}

export default ProfileView;
