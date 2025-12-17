import React, { useState, useEffect } from 'react';

const Admin = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('products');
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image: ''
  });

  useEffect(() => {
    fetchProducts();
    fetchOrders();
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

  const fetchOrders = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/orders');
      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
    }
  };

  const updateOrderStatus = async (orderId, status) => {
    try {
      await fetch(`http://localhost:5001/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      fetchOrders();
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:5001/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          price: parseInt(formData.price),
          image: formData.image
        }),
      });
      
      if (response.ok) {
        setFormData({ name: '', price: '', image: '' });
        fetchProducts();
        alert('Product added successfully!');
      }
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  return (
    <div style={{ 
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      minHeight: "100vh",
      padding: "40px 20px"
    }}>
      <h1 style={{
        textAlign: "center",
        fontSize: "2.5rem",
        color: "#333",
        marginBottom: "20px"
      }}>Admin Panel</h1>
      
      <div style={{ textAlign: "center", marginBottom: "40px" }}>
        <button
          onClick={() => setActiveTab('products')}
          style={{
            padding: "12px 24px",
            margin: "0 10px",
            background: activeTab === 'products' ? "#667eea" : "white",
            color: activeTab === 'products' ? "white" : "#667eea",
            border: "2px solid #667eea",
            borderRadius: "25px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "600"
          }}
        >
          Products
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          style={{
            padding: "12px 24px",
            margin: "0 10px",
            background: activeTab === 'orders' ? "#667eea" : "white",
            color: activeTab === 'orders' ? "white" : "#667eea",
            border: "2px solid #667eea",
            borderRadius: "25px",
            cursor: "pointer",
            fontSize: "1rem",
            fontWeight: "600"
          }}
        >
          Orders ({orders.length})
        </button>
      </div>
      
      {activeTab === 'products' && (
      <div style={{ display: 'flex', gap: '40px' }}>
        <div style={{ flex: 1 }}>
          <div style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}>
            <h2 style={{ 
              fontSize: "1.8rem", 
              color: "#333", 
              marginBottom: "25px",
              textAlign: "center"
            }}>Add New Dress</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '400px', margin: '0 auto' }}>
              <input
                type="text"
                placeholder="Dress Name (e.g., Elegant Evening Gown)"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                required
                style={{ 
                  padding: '15px', 
                  border: '2px solid #e1e8ed', 
                  borderRadius: '10px',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e1e8ed'}
              />
              <input
                type="number"
                placeholder="Price (₹)"
                value={formData.price}
                onChange={(e) => setFormData({...formData, price: e.target.value})}
                required
                style={{ 
                  padding: '15px', 
                  border: '2px solid #e1e8ed', 
                  borderRadius: '10px',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e1e8ed'}
              />
              <input
                type="url"
                placeholder="Dress Image URL"
                value={formData.image}
                onChange={(e) => setFormData({...formData, image: e.target.value})}
                required
                style={{ 
                  padding: '15px', 
                  border: '2px solid #e1e8ed', 
                  borderRadius: '10px',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                onBlur={(e) => e.target.style.borderColor = '#e1e8ed'}
              />
              <button 
                type="submit"
                style={{ 
                  padding: '15px', 
                  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '10px',
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  textTransform: 'uppercase',
                  letterSpacing: '1px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-2px)';
                  e.target.style.boxShadow = '0 10px 20px rgba(102, 126, 234, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                Add Dress
              </button>
            </form>
          </div>
        </div>

        <div style={{ flex: 2 }}>
          <div style={{
            background: "white",
            padding: "30px",
            borderRadius: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}>
            <h2 style={{ 
              fontSize: "1.8rem", 
              color: "#333", 
              marginBottom: "25px",
              textAlign: "center"
            }}>Current Dress Collection ({products.length})</h2>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', 
              gap: '20px' 
            }}>
              {products.map(product => (
                <div key={product._id} style={{ 
                  background: '#f8f9fa',
                  borderRadius: '15px', 
                  padding: '15px',
                  textAlign: 'center',
                  transition: 'transform 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-5px)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    style={{ 
                      width: '100%', 
                      height: '180px', 
                      objectFit: 'cover',
                      borderRadius: '10px',
                      marginBottom: '10px'
                    }} 
                  />
                  <h4 style={{ 
                    color: '#333', 
                    fontSize: '1.1rem',
                    margin: '10px 0'
                  }}>{product.name}</h4>
                  <p style={{ 
                    color: '#e74c3c', 
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    margin: 0
                  }}>₹{product.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      )}
      
      {activeTab === 'orders' && (
        <div style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          <h2 style={{ 
            fontSize: "1.8rem", 
            color: "#333", 
            marginBottom: "25px",
            textAlign: "center"
          }}>Order Management ({orders.length})</h2>
          
          {orders.length === 0 ? (
            <p style={{ textAlign: "center", color: "#666" }}>No orders yet</p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {orders.map(order => (
                <div key={order._id} style={{
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                  padding: "20px",
                  background: "#f9f9f9"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "15px" }}>
                    <div>
                      <h4 style={{ margin: 0, color: "#333" }}>Order #{order._id.slice(-6)}</h4>
                      <p style={{ margin: "5px 0", color: "#666" }}>{new Date(order.createdAt).toLocaleDateString()}</p>
                      <p style={{ margin: 0, fontWeight: "bold", color: "#e74c3c" }}>Total: ₹{order.totalAmount}</p>
                    </div>
                    <select
                      value={order.status}
                      onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      style={{
                        padding: "8px 12px",
                        borderRadius: "5px",
                        border: "1px solid #ddd",
                        background: order.status === 'pending' ? '#fff3cd' : 
                                   order.status === 'confirmed' ? '#d4edda' :
                                   order.status === 'shipped' ? '#cce5ff' :
                                   order.status === 'delivered' ? '#d1ecf1' : '#f8d7da'
                      }}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="shipped">Shipped</option>
                      <option value="delivered">Delivered</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "10px" }}>
                    {order.items.map((item, index) => (
                      <div key={index} style={{
                        display: "flex",
                        gap: "10px",
                        padding: "10px",
                        background: "white",
                        borderRadius: "8px",
                        alignItems: "center"
                      }}>
                        <img src={item.image} alt={item.name} style={{ width: "50px", height: "60px", objectFit: "cover", borderRadius: "5px" }} />
                        <div>
                          <p style={{ margin: 0, fontSize: "0.9rem", fontWeight: "bold" }}>{item.name}</p>
                          <p style={{ margin: 0, fontSize: "0.8rem", color: "#666" }}>Qty: {item.qty} × ₹{item.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Admin;