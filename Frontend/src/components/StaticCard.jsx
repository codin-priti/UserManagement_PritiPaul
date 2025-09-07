import React from "react";
import { User } from "lucide-react"; 

const StaticCard = () => {
  const stats = [
    { title: "Total Bookings", value: "6,589" },
    { title: "Total Rooms", value: "120" },
    { title: "Overall Occupancy Rate", value: "78%" },
    { title: "Total Transaction", value: "$12,345" },
  ];

  const styles = {
    container: {
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      marginTop: "20px",
    },
    card: {
      position: "relative", 
      background: "#fff",
      width: "330px",
      height: "160px",
      borderRadius: "10px",
      padding: "20px",
      boxShadow: "0px 0px 10px 0px #0000001A",
      border: "1px solid #60606026",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      justifyContent: "flex-start",
      textAlign: "left",
      transition: "transform 0.2s, box-shadow 0.2s",
      cursor: "default",
    },
    title: {
      fontSize: "16px",
      color: "#808080BF",
      fontWeight: 600,
      marginBottom: "8px",
    },
    value: {
      fontSize: "36px",
      fontWeight: 700,
      marginBottom: "8px",
      background: "conic-gradient(from 3.83deg at 78% -33.67%, #FFD341 0deg, #E58D00 360deg)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    icon: {
      position: "absolute",
      top: "70px",
      right: "20px",
      color: "#B0B0B0", 
      width: "26px",
      height: "26px",
    },
  };

  return (
<div style={styles.container}>
      {stats.map((stat, index) => (
        <div key={index} style={styles.card}>
          <div style={styles.titleRow}>
            <p style={styles.title}>{stat.title}</p>
            <User style={styles.icon} />
          </div>
          <h3 style={styles.value}>{stat.value}</h3>
        </div>
      ))}
    </div>

  );
};

export default StaticCard;
