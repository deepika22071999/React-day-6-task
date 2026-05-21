import { useEffect, useState } from "react";

function Task6() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProducts(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Product Details</h1>

      <div style={styles.cardContainer}>
        {products.map((product) => (
          <div key={product.id} style={styles.card}>
            <img
              src={product.image}
              alt={product.title}
              style={styles.image}
            />

            <h3>{product.title}</h3>

            <p>
              <strong>Price:</strong> ₹{product.price}
            </p>

            <p>
              <strong>Category:</strong> {product.category}
            </p>

            <p>
              <strong>Rating:</strong> {product.rating.rate}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    padding: "30px",
  },

  heading: {
    textAlign: "center",
    color: "white",
    marginBottom: "30px",
  },

  cardContainer: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
  },

  card: {
    width: "250px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
  },

  image: {
    width: "100px",
    height: "100px",
    objectFit: "contain",
  },
};

export default Task6;