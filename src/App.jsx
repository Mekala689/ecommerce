import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Products from "./Pages/Products";
import Cart from "./Pages/Cart";
import Login from "./Pages/Login";
import Admin from "./Pages/Admin";

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await fetch('http://localhost:5001/api/cart');
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error('Error fetching cart:', error);
    }
  };

  const addToCart = async (product) => {
    try {
      const response = await fetch('http://localhost:5001/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId: product._id, qty: 1 }),
      });
      const data = await response.json();
      setCart(data);
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const increaseQty = async (id) => {
    const item = cart.find(item => item.productId === id);
    if (item) {
      try {
        const response = await fetch(`http://localhost:5001/api/cart/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ qty: item.qty + 1 }),
        });
        const data = await response.json();
        setCart(data);
      } catch (error) {
        console.error('Error updating cart:', error);
      }
    }
  };

  const decreaseQty = async (id) => {
    const item = cart.find(item => item.productId === id);
    if (item) {
      try {
        const response = await fetch(`http://localhost:5001/api/cart/${id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ qty: item.qty - 1 }),
        });
        const data = await response.json();
        setCart(data);
      } catch (error) {
        console.error('Error updating cart:', error);
      }
    }
  };

  return (
    <Router>
      <div>
        <Navbar cartCount={cart.length} />
        <Routes>
          <Route path="/" element={<Login setUser={setUser} />} />
          <Route path="/home" element={<Home />} />
          <Route path="/products" element={<Products addToCart={addToCart} user={user} />} />
          <Route path="/cart" element={
            <Cart
              cart={cart}
              increaseQty={increaseQty}
              decreaseQty={decreaseQty}
            />
          } />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;