import React from "react";

const ProductCard = ({ item }) => {
  return (
    <div style={styles.card}>
      <img src={item.image} alt={item.name} style={styles.image} />
      <h3>{item.name}</h3>
      <p>₹{item.price}</p>
      <button>Add to Cart</button>
    </div>
  );
};

const styles = {
  card: {
    background: "#fff",
    padding: "15px",
    width: "200px",
    borderRadius: "10px",
    boxShadow: "0 0 10px #ccc",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
  },
};

export default ProductCard;
