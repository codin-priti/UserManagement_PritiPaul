import React from "react";

const rooms = [
  { category: "2 BHK Double Bed", count: 34, rate: "60%" },
  { category: "4 BHK Single Bed", count: 52, rate: "60%" },
  { category: "3 BHK Double Bed", count: 42, rate: "60%" },
  { category: "2 BHK Double Bed", count: 53, rate: "60%" },
];

const Room = () => {
  const styles = {
    container: {
      backgroundColor: "#fff",
      borderRadius: 16,
      padding: "24px",
      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.05)",
      maxWidth: 700,
      margin: "0 auto",
      fontFamily: "sans-serif",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 20,
    },
    title: {
  fontSize: "24px",
  fontWeight: 700,
  margin: "10px 0",
},

    select: {
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "6px 12px",
      fontSize: "14px",
      width: "120px",
      height: "40px",
      background: "#fff",
      cursor: "pointer",
      color: "#333",
      boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
    },
    table: {
      width: "100%",
      borderCollapse: "separate",
      borderSpacing: "0 10px",
    },
    theadRow: {
      backgroundColor: "#FFF7E6",
      fontWeight: "600",
      color: "#555",
      borderRadius: 10,
    },
    th: {
      textAlign: "left",
      padding: "14px 18px",
      fontSize: 14,
    },
    row: {
      backgroundColor: "#fff",
      border: "1px solid #E5E7EB",
      borderRadius: 10,
      boxShadow: "0 2px 6px rgba(0, 0, 0, 0.03)",
      transition: "all 0.2s ease",
    },
    td: {
      padding: "14px 18px",
      fontSize: 15,
      color: "#1F2937",
    },
    
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h4 style={styles.title}>Room Occupancy</h4>
        <select style={styles.select}>
          <option>Monthly</option>
          <option>Weekly</option>
          <option>Yearly</option>
        </select>
      </div>

      <table style={styles.table}>
        <thead>
          <tr style={styles.theadRow}>
            <th style={styles.th}>Room Category</th>
            <th style={styles.th}>Total Count</th>
            <th style={styles.th}>Occupancy Rate</th>
          </tr>
        </thead>
        <tbody>
          {rooms.map((room, idx) => (
            <tr
              key={idx}
              style={{
                ...styles.row,
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.01)";
                e.currentTarget.style.boxShadow =
                  "0 4px 10px rgba(0, 0, 0, 0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 2px 6px rgba(0, 0, 0, 0.03)";
              }}
            >
              <td style={styles.td}>{room.category}</td>
              <td style={styles.td}>{room.count}</td>
              <td style={styles.td}>{room.rate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Room;
