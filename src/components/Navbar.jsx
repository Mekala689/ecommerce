import React from "react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ cartCount }) => {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = React.useState('home');
  return (
    <nav
      style={{
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(20px)",
        color: "#333",
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 8px 32px rgba(0,0,0,0.1)",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        border: "1px solid rgba(255,255,255,0.2)"
      }}
    >
      <h2 style={{ 
        cursor: "pointer",
        fontSize: "2.2rem",
        fontWeight: "800",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        margin: 0,
        transition: "all 0.3s ease"
      }} onClick={() => navigate("/home")}>
        👗 FASHION PARADISE
      </h2>

      <div style={{ display: "flex", gap: "10px" }}>
        {[
          { name: "home", path: "/home" },
          { name: "products", path: "/products" },
          { name: "cart", path: "/cart" },
          { name: "admin", path: "/admin" },
          { name: "login", path: "/" }
        ].map((item) => (
          <button 
            key={item.name}
            onClick={() => {
              navigate(item.path);
              setActiveItem(item.name);
            }}
            style={{
              padding: "12px 24px",
              background: item.name === activeItem ? "linear-gradient(135deg, #667eea, #764ba2)" : "transparent",
              color: item.name === activeItem ? "white" : "#333",
              border: "2px solid #667eea",
              borderRadius: "25px",
              cursor: "pointer",
              fontSize: "1rem",
              fontWeight: "600",
              transition: "all 0.3s ease",
              textTransform: "capitalize",
              margin: "0 5px"
            }}
            onMouseEnter={(e) => {
              if (item.name !== activeItem) {
                e.target.style.background = "linear-gradient(135deg, #667eea, #764ba2)";
                e.target.style.color = "white";
              }
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 25px rgba(102, 126, 234, 0.3)";
            }}
            onMouseLeave={(e) => {
              if (item.name !== activeItem) {
                e.target.style.background = "transparent";
                e.target.style.color = "#333";
              }
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            {item.name === "cart" ? `Cart (${cartCount})` : item.name}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;