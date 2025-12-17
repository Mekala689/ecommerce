import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ setUser }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "admin@gmail.com" && password === "1234") {
      setUser({ email, role: "admin" });
      alert("Login Successful!");
      navigate("/home");
    } else if (email === "user@gmail.com" && password === "1234") {
      setUser({ email, role: "user" });
      alert("Login Successful!");
      navigate("/home");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "20px"
      }}
    >
      <form
        onSubmit={handleLogin}
        style={{
          width: "400px",
          padding: "40px",
          background: "rgba(255,255,255,0.95)",
          borderRadius: "20px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
          backdropFilter: "blur(10px)",
          border: "1px solid rgba(255,255,255,0.2)"
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "30px" }}>
          <h2 style={{ 
            fontSize: "2.2rem", 
            color: "#333", 
            marginBottom: "10px",
            fontWeight: "600"
          }}>Welcome Back</h2>
          <p style={{ color: "#666", fontSize: "1rem" }}>Sign in to your fashion account</p>
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label style={{ 
            display: "block", 
            marginBottom: "8px", 
            color: "#555", 
            fontWeight: "500" 
          }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "15px",
              border: "2px solid #e1e8ed",
              borderRadius: "10px",
              fontSize: "1rem",
              transition: "all 0.3s ease",
              outline: "none",
              boxSizing: "border-box"
            }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#e1e8ed"}
          />
        </div>

        <div style={{ marginBottom: "30px" }}>
          <label style={{ 
            display: "block", 
            marginBottom: "8px", 
            color: "#555", 
            fontWeight: "500" 
          }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              width: "100%",
              padding: "15px",
              border: "2px solid #e1e8ed",
              borderRadius: "10px",
              fontSize: "1rem",
              transition: "all 0.3s ease",
              outline: "none",
              boxSizing: "border-box"
            }}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#e1e8ed"}
          />
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "15px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            fontSize: "1.1rem",
            fontWeight: "600",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
            transition: "all 0.3s ease",
            textTransform: "uppercase",
            letterSpacing: "1px"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 10px 20px rgba(102, 126, 234, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "none";
          }}
        >
          Sign In
        </button>
        
        <div style={{ 
          textAlign: "center", 
          marginTop: "20px", 
          color: "#666", 
          fontSize: "0.9rem" 
        }}>
          <p>Admin: admin@gmail.com / 1234</p>
          <p>User: user@gmail.com / 1234</p>
        </div>
      </form>
    </div>
  );
};

export default Login;