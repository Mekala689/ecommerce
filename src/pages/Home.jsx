import React from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  return (
    <div style={{
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Hero Section */}
      <div style={{
        textAlign: "center",
        padding: "80px 20px",
        position: "relative",
        zIndex: 2
      }}>
        <h1 style={{
          fontSize: "4rem",
          fontWeight: "bold",
          color: "white",
          marginBottom: "20px",
          textShadow: "2px 2px 4px rgba(0,0,0,0.3)"
        }}>👗 Fashion Paradise</h1>
        
        <p style={{
          fontSize: "1.5rem",
          color: "rgba(255,255,255,0.9)",
          marginBottom: "40px",
          maxWidth: "600px",
          margin: "0 auto 40px"
        }}>Discover the latest trends in fashion. Premium quality dresses for every occasion.</p>
        
        <button
          onClick={() => navigate("/products")}
          style={{
            padding: "18px 40px",
            fontSize: "1.3rem",
            fontWeight: "600",
            background: "white",
            color: "#667eea",
            border: "none",
            borderRadius: "50px",
            cursor: "pointer",
            boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            letterSpacing: "1px"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-3px)";
            e.target.style.boxShadow = "0 15px 40px rgba(0,0,0,0.3)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 10px 30px rgba(0,0,0,0.2)";
          }}
        >
          🛍️ Shop Now
        </button>
      </div>
      
      {/* Features Section */}
      <div style={{
        background: "rgba(255,255,255,0.1)",
        backdropFilter: "blur(10px)",
        padding: "60px 20px",
        margin: "0 20px",
        borderRadius: "20px",
        marginBottom: "40px"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "30px",
          maxWidth: "1000px",
          margin: "0 auto"
        }}>
          <div style={{ textAlign: "center", color: "white" }}>
            <div style={{ fontSize: "3rem", marginBottom: "15px" }}>🚚</div>
            <h3 style={{ marginBottom: "10px" }}>Free Shipping</h3>
            <p style={{ opacity: 0.9 }}>Free delivery on orders above ₹2000</p>
          </div>
          <div style={{ textAlign: "center", color: "white" }}>
            <div style={{ fontSize: "3rem", marginBottom: "15px" }}>💎</div>
            <h3 style={{ marginBottom: "10px" }}>Premium Quality</h3>
            <p style={{ opacity: 0.9 }}>Handpicked premium fabrics and designs</p>
          </div>
          <div style={{ textAlign: "center", color: "white" }}>
            <div style={{ fontSize: "3rem", marginBottom: "15px" }}>🔄</div>
            <h3 style={{ marginBottom: "10px" }}>Easy Returns</h3>
            <p style={{ opacity: 0.9 }}>30-day hassle-free return policy</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;