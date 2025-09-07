import React, { useState, useEffect } from "react";
import axios from "axios";

const EditUserForm = ({ user, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    role: "",
    feature: "",
    designation: "",
    status: "Active",
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name ||"",
        email: user.email || "",
        mobile: user.mobile || "",
        address: user.address || "",
        role: user.role || "",
        feature: user.feature || "",
        designation: user.designation || "",
        status: user.status || "Active",
      });
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { data } = await axios.put(
        `http://localhost:5000/users/${user._id}`,
        formData
      );

      onUpdate(data);
      onClose();

      alert("User details editedsuccessfully!");
    } catch (err) {
      console.error("Failed to update user:", err);
    }
  };

  const styles = {
    container: {
      maxWidth: "700px",
      width: "75%",
      minHeight: "1000px",
      background: "#fff",
      borderRadius: "8px",
      boxShadow: "0px 2px 10px rgba(0,0,0,0.08)",
      display: "flex",
      flexDirection: "column",
      padding: "20px",
      boxSizing: "border-box",
    },
    header: {
      background: "transparent",
      padding: "16px 20px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: "10px",
    },
    title: {
      fontSize: "32px",
      fontWeight: 700,
      color: "#1F1F1F",
      marginRight: "210px",
    },
    label: {
      display: "block",
      fontSize: "16px",
      fontWeight: 500,
      color: "#808080",
      marginBottom: "6px",
    },
    input: {
      width: "90%",
      padding: "10px 12px",
      border: "1px solid #ddd",
      borderRadius: "4px",
      fontSize: "14px",
      outline: "none",
      marginBottom: "12px",
    },
    textarea: {
      width: "90%",
      padding: "10px 12px",
      border: "1px solid #ddd",
      borderRadius: "4px",
      fontSize: "14px",
      outline: "none",
      minHeight: "80px",
      resize: "vertical",
      marginBottom: "12px",
    },
    select: {
      width: "90%",
      padding: "12px 14px",
      borderRadius: "4px",
      border: "1px solid #ddd",
      fontSize: "14px",
      marginBottom: "14px",
      outline: "none",
      backgroundColor: "#fafafa",
    },
    actions: {
      display: "flex",
      justifyContent: "space-between",
      gap: "12px",
      marginTop: "20px",
    },
    cancelButton: {
      flex: 1,
      backgroundColor: "#f5f5f5",
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "12px 18px",
      cursor: "pointer",
      fontWeight: 600,
      color: "#333",
      textAlign: "center",
    },
    saveButton: {
      flex: 1,
      background: "linear-gradient(to right, #fbbf24, #f59e0b)",
      border: "none",
      borderRadius: "8px",
      padding: "12px 18px",
      cursor: "pointer",
      fontWeight: 600,
      color: "#fff",
      textAlign: "center",
    },
  };

  return (
    <>
      <div style={styles.header}>
        <span className="back-arrow" onClick={onClose}>
          ←
        </span>
        <h2 style={styles.title}>Edit User Details</h2>
      </div>

      <div style={styles.container}>
        <form onSubmit={handleSubmit}>
          <section>
            <label style={styles.label}>Name</label>
            <input
              style={styles.input}
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <label style={styles.label}>Email</label>
            <input
              style={styles.input}
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <label style={styles.label}>Mobile</label>
            <input
              style={styles.input}
              type="text"
              name="mobile"
              value={formData.mobile}
              onChange={handleChange}
            />

            <label style={styles.label}>Address</label>
            <textarea
              style={styles.textarea}
              name="address"
              value={formData.address}
              onChange={handleChange}
            />
          </section>

          <section>
            <label style={styles.label}>Role</label>
            <select
              style={styles.select}
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
              <option value="Manager">Manager</option>
            </select>

            <label style={styles.label}>Feature</label>
            <input
              style={styles.input}
              type="text"
              name="feature"
              value={formData.feature}
              onChange={handleChange}
            />
          </section>

          <section>
            <label style={styles.label}>Designation</label>
            <input
              style={styles.input}
              type="text"
              name="designation"
              value={formData.designation}
              onChange={handleChange}
            />

            <label style={styles.label}>Status</label>
            <select
              style={styles.select}
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </section>

          <div style={styles.actions}>
            <button
              type="button"
              onClick={onClose}
              style={styles.cancelButton}
            >
              Cancel
            </button>
            <button type="submit" style={styles.saveButton}>
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default EditUserForm;
