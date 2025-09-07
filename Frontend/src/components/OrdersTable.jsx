import React from "react";
import "../styles/OrdersTable.css";
import { Album } from "lucide-react";

const orders = [
  {
    name: "Abantika Sadhukhan",
    role: "Student",
    date: "23 May, 2025",
    id: "#17836576",
    category: "Room Category 1",
    amount: "$520",
    img: "https://plus.unsplash.com/premium_photo-1738776254709-a8872157f87d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0",
  },
  {
    name: "Abantika Sadhukhan",
    role: "Student",
    date: "23 May, 2025",
    id: "#78539",
    category: "Room Category 1",
    amount: "$2250",
    img: "https://plus.unsplash.com/premium_photo-1738776254709-a8872157f87d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0",
  },
  {
    name: "Abantika Sadhukhan",
    role: "Student",
    date: "23 May, 2025",
    id: "#368356",
    category: "Room Category 1",
    amount: "$4450",
    img: "https://plus.unsplash.com/premium_photo-1738776254709-a8872157f87d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0",
  },
  {
    name: "Abantika Sadhukhan",
    role: "Student",
    date: "23 May, 2025",
    id: "#5275583",
    category: "Room Category 1",
    amount: "$4450",
    img: "https://plus.unsplash.com/premium_photo-1738776254709-a8872157f87d?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0",
  },
];

const OrdersPage = () => {
  return (
    <div className="orders-container">
      <h1 className="orders-title">Orders & Transactions</h1>

      <div className="revenue-card">
        <div className="revenue-header">
          <div className="revenue-items">
            {[
              { label: "Total Revenue", value: "$375,874" },
              { label: "Room Revenue", value: "5,874" },
              { label: "Other Revenue", value: "35,874" },
            ].map((item, index) => (
              <div className="revenue-item" key={index}>
                <Album size={16} color="#2563eb" className="icon" />
                <span className="card-label">{item.label}</span>
                <div className="card-value">{item.value}</div>
              </div>
            ))}
          </div>

          <select className="time-indicator">
            <option>Last 7 Days</option>
            <option>Last 5 Days</option>
            <option>Last 2 Days</option>
          </select>
        </div>

        <button className="report-button">View Report</button>
      </div>

      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Purchase Date</th>
              <th>Purchase ID</th>
              <th>Room Category</th>
              <th className="align-right">Paid Amount</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order, index) => (
              <tr
                key={index}
                className="table-row"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.01)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 10px rgba(0, 0, 0, 0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                <td className="user-cell" data-label="Name">
                  <img src={order.img} alt={order.name} />
                  <div className="user-info">
                    <p className="user-name">{order.name}</p>
                    <p className="user-role">{order.role}</p>
                  </div>
                </td>
                <td data-label="Purchase Date">{order.date}</td>
                <td data-label="Purchase ID">{order.id}</td>
                <td data-label="Room Category">{order.category}</td>
                <td className="amount" data-label="Paid Amount">
                  {order.amount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrdersPage;
