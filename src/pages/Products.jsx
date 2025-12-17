import React, { useState, useEffect } from "react";

const Products = ({ addToCart, user }) => {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({ name: '', price: '', image: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/products');
      const data = await response.json();
      setProducts(data);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleAddProduct = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5001/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: formData.name, price: parseInt(formData.price), image: formData.image })
      });
      if (response.ok) {
        setFormData({ name: '', price: '', image: '' });
        setShowAddForm(false);
        fetchProducts();
        alert('Product added successfully!');
      }
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      try {
        await fetch(`http://localhost:5001/api/products/${id}`, { method: 'DELETE' });
        fetchProducts();
        alert('Product deleted successfully!');
      } catch (error) {
        console.error('Error deleting product:', error);
      }
    }
  };

  return (
    <div style={{ 
      padding: "40px 20px", 
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      minHeight: "100vh"
    }}>
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1 style={{
          color: "white",
          fontSize: "3rem",
          marginBottom: "20px",
          textShadow: "2px 2px 4px rgba(0,0,0,0.3)"
        }}>Fashion Collection</h1>
        
        {user?.role === "admin" && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            style={{
              padding: "12px 24px",
              background: "white",
              color: "#667eea",
              border: "none",
              borderRadius: "25px",
              fontSize: "1rem",
              fontWeight: "600",
              cursor: "pointer",
              marginBottom: "20px"
            }}
          >
            {showAddForm ? "Cancel" : "Add New Product"}
          </button>
        )}
        
        {showAddForm && user?.role === "admin" && (
          <div style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            maxWidth: "400px",
            margin: "0 auto 20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}>
            <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <input
                type="text"
                placeholder="Product Name"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
              />
              <input
                type="number"
                placeholder="Price"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
                style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
              />
              <input
                type="url"
                placeholder="Image URL"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                required
                style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '5px' }}
              />
              <button type="submit" style={{
                padding: '12px',
                background: '#667eea',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}>Add Product</button>
            </form>
          </div>
        )}
      </div>

      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", 
        gap: "30px",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        {products.map((item) => (
          <div
            key={item._id}
            style={{
              background: "white",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer"
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = "translateY(-10px)";
              e.target.style.boxShadow = "0 25px 50px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "0 15px 35px rgba(0,0,0,0.1)";
            }}
          >
            <div style={{ position: "relative", overflow: "hidden" }}>
              <img 
                src={item.image} 
                alt={item.name}
                style={{
                  width: "100%",
                  height: "350px",
                  objectFit: "cover",
                  transition: "transform 0.3s ease"
                }}
                onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
              />
            </div>
            <div style={{ padding: "25px" }}>
              <h3 style={{
                margin: "0 0 10px 0",
                fontSize: "1.4rem",
                color: "#333",
                fontWeight: "600"
              }}>{item.name}</h3>
              <p style={{
                fontSize: "1.5rem",
                color: "#e74c3c",
                fontWeight: "bold",
                margin: "15px 0"
              }}>₹{item.price}</p>

              <div style={{ display: "flex", gap: "10px" }}>
                <button 
                  onClick={() => addToCart(item)}
                  style={{
                    flex: 1,
                    padding: "15px",
                    background: "linear-gradient(45deg, #667eea, #764ba2)",
                    color: "white",
                    border: "none",
                    borderRadius: "10px",
                    fontSize: "1rem",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                >
                  Add to Cart
                </button>
                
                {user?.role === "admin" && (
                  <button 
                    onClick={() => handleDeleteProduct(item._id)}
                    style={{
                      padding: "15px",
                      background: "#e74c3c",
                      color: "white",
                      border: "none",
                      borderRadius: "10px",
                      fontSize: "1rem",
                      cursor: "pointer",
                      transition: "all 0.3s ease"
                    }}
                  >
                    Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;