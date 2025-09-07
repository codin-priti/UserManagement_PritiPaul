import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const data = [
  { month: "Jan", revenue: 10000 },
  { month: "Feb", revenue: 20000 },
  { month: "Mar", revenue: 15000 },
  { month: "Apr", revenue: 25000 },
  { month: "May", revenue: 30000 },
  { month: "Jun", revenue: 26012.5 },
  { month: "Jul", revenue: 0 }, 
  { month: "Aug", revenue: null },
  { month: "Sep", revenue: null },
  { month: "Oct", revenue: null },
  { month: "Nov", revenue: null },
  { month: "Dec", revenue: null },
];

const RoomChart = () => {
  const styles = {
    container: {
      background: "#fff",
      borderRadius: "16px",
      padding: "24px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
      display: "flex",
      flexDirection: "column",
      width: "100%",
      maxWidth: "900px",
      minHeight: "400px",
      boxSizing: "border-box",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "12px",
    },
    title: {
      fontSize: "24px",
      fontStyle:"bold",
      fontWeight: 700,
      color: "#1F1F1F",
      margin: 0,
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
  };

  return (
    <div style={styles.container}>
      
      <div style={styles.header}>
        <h4 style={styles.title}>Collection of Rooms</h4>
        <select style={styles.select}>
          <option>Monthly</option>
          <option>Weekly</option>
          <option>Yearly</option>
        </select>
      </div>

      
      <ResponsiveContainer width="100%" height={320}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 14, fill: "#999" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 14, fill: "#999" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#111827",
              color: "#fff",
              borderRadius: "6px",
              border: "none",
              fontSize: "13px",
            }}
            itemStyle={{ color: "#fff" }}
            formatter={(value) => `$${value.toLocaleString()}`}
          />
         
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#F59E0B"
            strokeWidth={3}
            dot={{ r: 5, fill: "#F59E0B", strokeWidth: 2 }}
            connectNulls
          />

        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RoomChart;
