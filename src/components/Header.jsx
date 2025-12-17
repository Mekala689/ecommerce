import React from "react";

export default function Header({ setPage }) {
  return (
    <nav style={styles.nav}>
      <h2 style={styles.logo}>MyShop</h2>

      <div style={styles.links}>
        <button style={styles.btn} onClick={() => setPage("products")}>
          Products
        </button>

        <button style={styles.btn} onClick={() => setPage("cart")}>
          Cart
        </button>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    width: "100%",
    padding: "15px 20px",
    background: "#222",
    color: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  links: {
    display: "flex",
    gap: "20px",
  },
  btn: {
    background: "transparent",
    border: "1px solid white",
    padding: "6px 12px",
    color: "white",
    cursor: "pointer",
    borderRadius: "5px",
  },
  logo: {
    margin: 0,
  },
};

