import React, { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://your-backend-url.com/products") // Replace with your deployed backend URL
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching products:", error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading products...</div>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Affiliate Products</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((product, idx) => (
          <li key={idx} style={{ marginBottom: "30px", borderBottom: "1px solid #ccc", paddingBottom: "20px" }}>
            <img
              src={product.imageUrl}
              alt={product.name}
              style={{ width: "150px", height: "150px", objectFit: "contain" }}
            />
            <h2>{product.name}</h2>
            <p>{product.description}</p>
            <p><strong>Price:</strong> {product.price}</p>
            <a href={product.affiliateLink} target="_blank" rel="noopener noreferrer" style={{ color: "blue" }}>
              Buy Now
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
