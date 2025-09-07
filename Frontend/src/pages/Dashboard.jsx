import React from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import StaticCard from "../components/StaticCard";
import Chart from "../components/Chart";
import Room from "../components/Room";
import OrdersTable from "../components/OrdersTable";

const Dashboard = () => {
const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background: "#f5f6fa",
    fontFamily: "'Poppins', sans-serif",
    color: "#1f1f1f",
  },
  mainContent: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    padding: "20px 30px",
    overflowX: "hidden",
  },
  statsCards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  chartsSection: {
    display: "grid",
    gridTemplateColumns: "2fr 1fr",
    gap: "20px",
    marginTop: "30px",
    alignItems: "start",
  },
  ordersTable: {
    marginTop: "30px",
    background: "#fff",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    overflowX: "auto",
  },
  chartWrapper: {
    background: "#fff",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    height: "100%",
  },
  roomWrapper: {
    background: "#fff",
    borderRadius: "16px",
    padding: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    height: "100%",
  },
  navbarWrapper: {
    marginBottom: "20px",
  },
};

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.mainContent}>
        <Navbar />
        <div style={styles.statsCards}>
          <StaticCard />
          
        </div>
        <div style={styles.chartsSection}>
          <Chart />
          <Room />
        </div>
        <div style={styles.ordersTable}>
          <OrdersTable />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
