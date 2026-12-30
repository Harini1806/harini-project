import React from "react";
import "./App.css";

function App() {
  return (
    <div className="landing-page">
      <div className="overlay">
        <div className="welcome-content">
          <h1>Paradise Nursery</h1>
          <p>Bring Nature Into Your Home</p>
          <p>Discover beautiful plants and create your own green paradise.</p>

          <button
            className="get-started-btn"
            onClick={() => (window.location.href = "./ProductList")}
          >
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
