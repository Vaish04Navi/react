import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  if (selected) {
    return (
      <div className="details">
        <button className="back" onClick={() => setSelected(null)}>← Home</button>
        <h2>{selected.title}</h2>
        <img src={selected.image} alt={selected.title} />
        <p>{selected.description}</p>
        <p><b>${selected.price}</b></p>
      </div>
    );
  }

  return (
    <div>
      <header>
        <h1>E commerce 
          
        </h1>
      </header>
      <div className="grid">
        {products.map(p => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.title} />
            <h3>{p.title}</h3>
            <p>${p.price}</p>
            <button onClick={() => setSelected(p)}>View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;