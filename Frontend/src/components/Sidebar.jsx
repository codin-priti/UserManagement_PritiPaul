import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import { LayoutDashboard, User } from "lucide-react";

const Sidebar = () => {
  const styles = {
    sidebar: {
      width: "320px",
      height: "1020px",
      margin: "30px",
      borderRadius: "15px",
      backgroundColor: "#fff",
      padding: "20px",
      boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
      fontFamily: '"Open Sans", sans-serif',
      display: "flex",
      flexDirection: "column",
    },
    logoContainer: {
      textAlign: "center",
      marginBottom: "20px",
    },
    logo: {
      width: "150px",
      height: "auto",
    },
    divider: {
      height: "1px",
      backgroundColor: "#e0e0e0",
      margin: "20px 0",
    },
    menu: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      flex: 1,
    },
    menuItem: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      width: "100%",
      borderRadius: "10px",
      textDecoration: "none",
      color: "#808080BF",
      padding: "10px 15px",
      marginBottom: "10px",
      transition: "all 0.3s ease",
      fontSize: "20px",
      fontWeight: 400,
      lineHeight: "20px",
    },
  };

  const hoverBackground = "linear-gradient(180deg, #FFF9C4, #FFE082, #FFD54F)";

  return (
    <div style={styles.sidebar}>
      <div style={styles.logoContainer}>
        <img src={logo} alt="Logo" style={styles.logo} />
      </div>

      <div style={styles.divider}></div>

      <ul style={styles.menu}>
        <li>
          <Link
            to="/dashboard"
            style={styles.menuItem}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundImage = hoverBackground;
              e.currentTarget.style.color = "#E58D00";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundImage = "none";
              e.currentTarget.style.color = "#808080BF";
            }}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </Link>
        </li>
        <li>
          <Link
            to="/users"
            style={styles.menuItem}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundImage = hoverBackground;
              e.currentTarget.style.color = "#E58D00";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundImage = "none";
              e.currentTarget.style.color = "#808080BF";
            }}
          >
            <User size={20} />
            User Management
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
