import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "./CartSlice";

function CartItem() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleIncrease = (item) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1,
      })
    );
  };

  const handleDecrease = (item) => {
    if (item.quantity > 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: item.quantity - 1,
        })
      );
    }
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  const handleContinueShopping = () => {
    window.location.href = "./ProductList";
  };

  const handleCheckout = () => {
    alert("Coming Soon! Thank you for shopping with Paradise Nursery.");
  };

  return (
    <div
      style={{
        padding: "30px",
        backgroundColor: "#f1f8e9",
        minHeight: "100vh",
      }}
    >
      <h1 style={{ textAlign: "center", color: "#2e7d32" }}>
        Shopping Cart
      </h1>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: "center", padding: "30px" }}>
          <h2>Your cart is empty!</h2>
          <p>Add some beautiful plants to your shopping cart.</p>
          <button onClick={handleContinueShopping}>
            Continue Shopping
          </button>
        </div>
      ) : (
        <>
          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "15px",
                backgroundColor: "white",
                padding: "20px",
                margin: "20px auto",
                maxWidth: "900px",
                borderRadius: "10px",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "120px",
                  height: "120px",
                  objectFit: "cover",
                  borderRadius: "8px",
                }}
              />

              <div>
                <h2>{item.name}</h2>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
                <p>
                  Subtotal: ₹{item.price * item.quantity}
                </p>
              </div>

              <div>
                <button onClick={() => handleDecrease(item)}>
                  -
                </button>

                <span style={{ margin: "0 15px" }}>
                  {item.quantity}
                </span>

                <button onClick={() => handleIncrease(item)}>
                  +
                </button>

                <br />

                <button
                  onClick={() => handleRemove(item.id)}
                  style={{
                    marginTop: "15px",
                    backgroundColor: "#d32f2f",
                    color: "white",
                    padding: "10px",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div style={{ textAlign: "center", marginTop: "30px" }}>
            <h2>Total Amount: ₹{totalAmount}</h2>

            <button
              onClick={handleContinueShopping}
              style={{
                padding: "12px 25px",
                margin: "10px",
                backgroundColor: "#388e3c",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Continue Shopping
            </button>

            <button
              onClick={handleCheckout}
              style={{
                padding: "12px 25px",
                margin: "10px",
                backgroundColor: "#2e7d32",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default CartItem;
