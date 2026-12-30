import React from "react";
import { useDispatch } from "react-redux";
import { addItem } from "./CartSlice";

const plants = [
  {
    id: 1,
    name: "Aloe Vera",
    category: "Succulent",
    price: 250,
    image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09",
  },
  {
    id: 2,
    name: "Snake Plant",
    category: "Indoor Plants",
    price: 350,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee",
  },
  {
    id: 3,
    name: "Peace Lily",
    category: "Indoor Plants",
    price: 400,
    image: "https://images.unsplash.com/photo-1593691509543-c55fb32e5cee",
  },
  {
    id: 4,
    name: "Cactus",
    category: "Succulent",
    price: 200,
    image: "https://images.unsplash.com/photo-1459411552884-841db9b3cc2a",
  },
  {
    id: 5,
    name: "Money Plant",
    category: "Climbers",
    price: 300,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b",
  },
  {
    id: 6,
    name: "Areca Palm",
    category: "Indoor Plants",
    price: 500,
    image: "https://images.unsplash.com/photo-1545239351-1141bd82e8a6",
  },
];

function ProductList() {
  const dispatch = useDispatch();

  const categories = [...new Set(plants.map((plant) => plant.category))];

  return (
    <div style={{ padding: "30px", backgroundColor: "#f1f8e9" }}>
      <h1 style={{ textAlign: "center", color: "#2e7d32" }}>
        Paradise Nursery Plants
      </h1>

      {categories.map((category) => (
        <section key={category}>
          <h2 style={{ color: "#388e3c" }}>{category}</h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "25px",
            }}
          >
            {plants
              .filter((plant) => plant.category === category)
              .map((plant) => (
                <div
                  key={plant.id}
                  style={{
                    width: "250px",
                    padding: "20px",
                    backgroundColor: "white",
                    borderRadius: "12px",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    textAlign: "center",
                  }}
                >
                  <img
                    src={plant.image}
                    alt={plant.name}
                    style={{
                      width: "100%",
                      height: "180px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />

                  <h3>{plant.name}</h3>
                  <p>Price: ₹{plant.price}</p>

                  <button
                    onClick={() => dispatch(addItem(plant))}
                    style={{
                      backgroundColor: "#2e7d32",
                      color: "white",
                      padding: "10px 20px",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer",
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default ProductList;
