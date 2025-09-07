import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CreateUser.css";

const CreateUserForm = ({ onClose }) => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    address: "",
    designation: "",
    note: "",
    role: "",
    feature: "",
    profileImage: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files?.length > 0) {
      const file = files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setFormData((prev) => ({ ...prev, [name]: reader.result }));
      };
      reader.readAsDataURL(file);
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/createUser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("User created:", data);
        navigate("/users");
        onClose();
      } else {
        console.error("Failed to create user");
      }
    } catch (err) {
      console.error("Error creating user:", err);
    }
  };

  return (
    <>
      <div className="page-header">
        <div className="form-header">
          <span className="back-arrow" onClick={onClose}>←</span>
          <h2 className="form-title">Add New User</h2>
        </div>
      </div>

      <div className="form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-body">
            <div className="section">
              <h3 className="section-title">User Details</h3>

              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter User Name"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Enter Mobile Number"
                  value={formData.mobile}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Profile Image</label>
                <div
                  className="file-upload-wrapper"
                  onClick={() => document.getElementById("profileImage").click()}
                >
                  <div className="upload-icon">📷</div>
                  <input
                    type="file"
                    id="profileImage"
                    name="profileImage"
                    className="file-input"
                    accept="image/*"
                    onChange={handleChange}
                  />
                  <div className="upload-text">
                    Drop your Image here or Browse
                  </div>
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email Address"
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  placeholder="Enter Address"
                  value={formData.address}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Designation</label>
                <select
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                >
                  <option value="">Choose Designation</option>
                  <option value="Manager">Manager</option>
                  <option value="Developer">Developer</option>
                  <option value="Designer">Designer</option>
                  <option value="Team Lead">Team Lead</option>
                  <option value="HR">HR</option>
                </select>
              </div>

              <div className="form-group">
                <label>Note</label>
                <div className="rich-editor">
                  <div className="editor-toolbar">
                    <button type="button" className="editor-btn"><b>B</b></button>
                    <button type="button" className="editor-btn"><i>I</i></button>
                    <button type="button" className="editor-btn"><u>U</u></button>
                    <button type="button" className="editor-btn">🔗</button>
                  </div>
                  <div
                    className="editor-content"
                    contentEditable
                    onInput={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        note: e.currentTarget.textContent,
                      }))
                    }
                  />
                </div>
              </div>
            </div>

            <div className="role-section-wrapper">
              <div className="section">
                <h3 className="section-title">Role Details</h3>

                <div className="form-group">
                  <label>Role</label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                  >
                    <option value="">Choose Role</option>
                    <option value="Admin">Admin</option>
                    <option value="User">User</option>
                    <option value="Editor">Editor</option>
                    <option value="Viewer">Viewer</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Feature Name</label>
                  <select
                    name="feature"
                    value={formData.feature}
                    onChange={handleChange}
                  >
                    <option value="">Choose Feature</option>
                    <option value="Dashboard">Dashboard</option>
                    <option value="Reports">Reports</option>
                    <option value="Analytics">Analytics</option>
                    <option value="Settings">Settings</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="button-group">
            <button type="button" className="btn draft-btn">
              Save to Draft
            </button>
            <button type="submit" className="btn publish-btn">
              Publish this Service
            </button>
          </div>
        </form>
      </div>
    </>
  );
};

export default CreateUserForm;
