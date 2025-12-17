import React from "react";
import { useNavigate } from "react-router-dom";

const Cart = ({ cart, increaseQty, decreaseQty }) => {
  const navigate = useNavigate();
  
  const handleCheckout = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customerEmail: 'customer@example.com' })
      });
      
      if (response.ok) {
        alert('Order placed successfully!');
        window.location.reload();
      }
    } catch (error) {
      console.error('Error placing order:', error);
    }
  };
  const grandTotal = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.qty || 0),
    0
  );

  return (
    <div style={{ 
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      minHeight: "100vh",
      padding: "40px 20px"
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", maxWidth: "1200px", margin: "0 auto", gap: "40px" }}>
        <div style={{ flex: 1 }}>
          <h1 style={{
            fontSize: "2.5rem",
            color: "#333",
            marginBottom: "30px",
            textAlign: "center"
          }}>Your Shopping Cart</h1>

          {cart.length === 0 ? (
            <div style={{
              textAlign: "center",
              padding: "60px",
              background: "white",
              borderRadius: "20px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
            }}>
              <h2 style={{ color: "#666", fontSize: "1.5rem" }}>Your Cart is Empty</h2>
              <p style={{ color: "#999" }}>Add some beautiful dresses to get started!</p>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={item._id}
                style={{
                  display: "flex",
                  gap: "25px",
                  background: "white",
                  padding: "25px",
                  marginBottom: "20px",
                  borderRadius: "20px",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s ease"
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "translateY(-5px)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "translateY(0)"}
              >
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={{
                    width: "150px",
                    height: "200px",
                    objectFit: "cover",
                    borderRadius: "15px"
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    fontSize: "1.4rem", 
                    color: "#333", 
                    marginBottom: "10px" 
                  }}>{item.name}</h3>
                  <p style={{ 
                    fontSize: "1.2rem", 
                    color: "#e74c3c", 
                    fontWeight: "bold",
                    marginBottom: "20px"
                  }}>Price: ₹{item.price}</p>

                  <div style={{ 
                    display: "flex", 
                    alignItems: "center", 
                    gap: "15px",
                    marginBottom: "20px"
                  }}>
                    <button 
                      onClick={() => decreaseQty(item.productId)}
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        border: "none",
                        background: "#e74c3c",
                        color: "white",
                        fontSize: "1.2rem",
                        cursor: "pointer",
                        transition: "all 0.3s ease"
                      }}
                    >-</button>
                    <span style={{ 
                      fontSize: "1.3rem", 
                      fontWeight: "bold",
                      minWidth: "30px",
                      textAlign: "center"
                    }}>{item.qty}</span>
                    <button 
                      onClick={() => increaseQty(item.productId)}
                      style={{
                        width: "40px",
                        height: "40px",
                        borderRadius: "50%",
                        border: "none",
                        background: "#27ae60",
                        color: "white",
                        fontSize: "1.2rem",
                        cursor: "pointer",
                        transition: "all 0.3s ease"
                      }}
                    >+</button>
                  </div>

                  <p style={{
                    fontSize: "1.3rem",
                    fontWeight: "bold",
                    color: "#2c3e50"
                  }}>
                    Total: ₹{item.price * item.qty}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div
            style={{
              width: "350px",
              height: "fit-content",
              background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
              padding: "30px",
              borderRadius: "20px",
              textAlign: "center",
              color: "white",
              boxShadow: "0 15px 35px rgba(0,0,0,0.2)",
              position: "sticky",
              top: "20px"
            }}
          >
            <h2 style={{ marginBottom: "20px", fontSize: "1.8rem" }}>Order Summary</h2>
            <div style={{ 
              background: "rgba(255,255,255,0.2)",
              padding: "20px",
              borderRadius: "15px",
              marginBottom: "20px"
            }}>
              <h3 style={{ marginBottom: "15px" }}>Grand Total:</h3>
              <h1 style={{ fontSize: "2.5rem", margin: 0 }}>₹{grandTotal}</h1>
            </div>
            <button 
              onClick={handleCheckout}
              style={{
                width: "100%",
                padding: "15px",
                background: "white",
                color: "#667eea",
                border: "none",
                borderRadius: "10px",
                fontSize: "1.2rem",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
            >
              Place Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;