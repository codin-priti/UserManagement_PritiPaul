import React, { useState, useEffect } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/UserManagement.css";
import CreateUserForm from "../components/CreateUser";
import EditUserForm from "../components/EditUser";
import { Search, User } from "lucide-react";

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const fetchUsers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleUserUpdate = (updatedUser) => {
    setUsers((prev) =>
      prev.map((user) => (user._id === updatedUser._id ? updatedUser : user))
    );
    setSelectedUsers((prev) =>
      prev.map((user) => (user._id === updatedUser._id ? updatedUser : user))
    );
    setEditingUser(null);
  };

  const filteredUsers = users.filter(
    (user) =>
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.designation?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user._id?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleUser = (user) => {
    setSelectedUsers((prev) => {
      if (prev.find((u) => u._id === user._id)) {
        return prev.filter((u) => u._id !== user._id);
      } else {
        return [...prev, user];
      }
    });
    setShowForm(false);
    setEditingUser(null);
  };

  const deleteUser = async (user) => {
    try {
      await axios.delete(`http://localhost:5000/users/${user._id}`);
      setUsers((prev) => prev.filter((u) => u._id !== user._id));
      alert(`User profile for "${user.name}" deleted`);
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  };

  return (
    <div className="app-container">
      <Sidebar activeItem="user-management" />
      <main className="main-content">
        <Navbar />
        <div style={{ display: "flex", height: "100%" }}>
          <div className="content-wrapper" style={{ flex: 3.5}}>
            <div className="page-header">
              <User size={30} className="header-icon" />
              <h2>User Management</h2>
            </div>
            <div className="user-search-add" role="search">
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Search
                className="search-icon"
                size={18}
                stroke="#e58d00"
                style={{ position: "relative", right: "36px", top: "2px" }}
              />
              <button
                aria-label="Add new user"
                className="add-btn"
                type="button"
                onClick={() => {
                  setShowForm(true);
                  setSelectedUsers([]);
                  setEditingUser(null);
                }}
              >
                +
              </button>
            </div>
            <div className="table-header">
              <div>Name</div>
              <div>Designation</div>
              <div>Role</div>
              <div>Status</div>
              <div>Actions</div>
            </div>
            <div className="user-list">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => {
                  const isSelected = selectedUsers.find(
                    (u) => u._id === user._id
                  );
                  return (
                    <div
                      key={user._id}
                      className={`user-row ${isSelected ? "selected" : ""}`}
                      onClick={() => toggleUser(user)}
                    >
                      <div className="user-info">
                        <div className="user-name">{user.name}</div>
                        <div className="user-id">{user._id}</div>
                      </div>
                      <div className="user-designation">
                        <div>{user.designation || "N/A"}</div>
                      </div>
                      <div>
                        <div className="role-label">{user.role || "N/A"}</div>
                      </div>
                      <div>
                        <div className="status">{user.status || "Active"}</div>
                      </div>
                      <div className="action-buttons">
                        <button
                          className="icon-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingUser(user);
                            setShowForm(false);
                            setSelectedUsers([]);
                          }}
                        >
                          ✏️
                        </button>
                        <button
                          className="icon-btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteUser(user);
                          }}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div style={{ textAlign: "center", padding: "20px" }}>
                  No users found.
                </div>
              )}
            </div>
          </div>
          <div className="details-panel-container">
            {editingUser ? (
              <EditUserForm
                user={editingUser}
                onClose={() => setEditingUser(null)}
                onUpdate={handleUserUpdate}
              />
            ) : showForm ? (
              <CreateUserForm
                onClose={() => setShowForm(false)}
                onUserCreated={fetchUsers}
              />
            ) : selectedUsers.length > 0 ? (
              selectedUsers.map((user) => (
                <div key={user._id} className="details-panel">
                  <div className="details-header">
                    <img
                      src={
                        user.profileImage
                          ? `http://localhost:5000${user.profileImage}`
                          :  "https://plus.unsplash.com/premium_photo-1738776254709-a8872157f87d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0"
                      }
                      alt={user.name}
                      width={48}
                      height={48}
                    />
                    <div className="details-text">
                      <div className="name">{user.name}</div>
                      <div className="subtext">{user._id}</div>
                    </div>
                    <button onClick={() => toggleUser(user)}>×</button>
                  </div>
                  <section className="detail-card">
                    <header>
                      <h2>Basic Info</h2>
                    </header>
                    <div className="detail-row">
                      <label>Email</label>
                      <span>{user.email}</span>
                    </div>
                    <div className="detail-row">
                      <label>Phone</label>
                      <span>{user.mobile}</span>
                    </div>
                    <div className="detail-row">
                      <label>Address</label>
                      <span>{user.address}</span>
                    </div>
                  </section>
                  <section className="detail-card1">
                    <header>
                      <h2>Role Details</h2>
                    </header>
                    <div className="detail-row">
                      <label>Role</label>
                      <span>{user.role}</span>
                    </div>
                    <div className="detail-row">
                      <label>Feature</label>
                      <span>{user.feature}</span>
                    </div>
                  </section>
                  <section className="detail-card2">
                    <header>
                      <h2>Designation</h2>
                    </header>
                    <div className="designation-big">{user.designation}</div>
                  </section>
                  <button
                    className="delete-button"
                    onClick={() => deleteUser(user)}
                  >
                    Delete this User Profile
                  </button>
                </div>
              ))
            ) : (
              <div style={{ fontStyle: "italic", padding: "24px" }}></div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserManagement;
