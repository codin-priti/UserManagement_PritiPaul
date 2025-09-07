import React from "react";
import { Search } from "lucide-react";

const Navbar = () => {
  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "12px 24px",
      backgroundColor: "#fff",
      position: "sticky",
      top: 0,
      width: "100%",
      maxWidth: "1511px",
      margin: "0 auto",
      borderRadius: "15px",
      height: "80px",
      boxShadow: "0px 2px 12px rgba(0, 0, 0, 0.08)",
      zIndex: 1000,
    },
    searchContainer: {
      position: "relative",
      width: "700px",
      maxWidth: "100%",
    },
    searchInput: {
      width: "100%",
      height: "50px",
      padding: "10px 45px 10px 20px",
      borderRadius: "10px",
      fontSize: "15px",
      border: "1px solid rgba(31, 31, 31, 0.1)",
      outline: "none",
      backgroundColor: "#fff",
    },
    searchIconContainer: {
      position: "absolute",
      right: "12px",
      top: "50%",
      transform: "translateY(-50%)",
      backgroundColor: "#f3ebd1",
      borderRadius: "8px",
      width: "32px",
      height: "32px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
    },
    searchIcon: {
      stroke: "#E58D00",
      width: "16px",
      height: "16px",
    },
    profileImg: {
      borderRadius: "50%",
      cursor: "pointer",
      width: "42px",
      height: "42px",
      objectFit: "cover",
      marginLeft: "20px",
    },
  };

  return (
    <div style={styles.navbar}>
      <div style={styles.searchContainer}>
        <input type="search" placeholder="Search..." style={styles.searchInput} />
        <div style={styles.searchIconContainer}>
          <Search style={styles.searchIcon} />
        </div>
      </div>

      <img
        src="https://plus.unsplash.com/premium_photo-1738550163737-ebf87ad50217?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZSUyMHBpY3R1cmUlMjBmb3IlMjBnaXJsc3xlbnwwfHwwfHx8MA%3D%3D"
        alt="profile"
        style={styles.profileImg}
      />
    </div>
  );
};

export default Navbar;
