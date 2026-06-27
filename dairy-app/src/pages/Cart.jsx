import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";

function Cart() {
  const {
    cart,
    removeItem,
    increaseQty,
    decreaseQty,
  } = useContext(CartContext);

  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div
        style={{
          maxWidth: "1200px",
          margin: "30px auto",
          padding: "20px",
          paddingBottom: "140px",
        }}
      >
        <h1
          style={{
            marginBottom: "25px",
            color: "#111827",
          }}
        >
          🛒 Your Cart
        </h1>

        {cart.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "50px",
              background: "#fff",
              borderRadius: "20px",
              boxShadow:
                "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            <h2>Your cart is empty</h2>

            <button
              onClick={() => navigate("/home")}
              style={{
                padding: "12px 25px",
                background: "#22c55e",
                color: "#fff",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <>
            {cart.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "15px",
                  flexWrap: "wrap",
                  background: "#fff",
                  padding: "20px",
                  borderRadius: "16px",
                  marginBottom: "20px",
                  boxShadow:
                    "0 2px 12px rgba(0,0,0,0.08)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    borderRadius: "12px",
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h3>{item.name}</h3>

                  <p
                    style={{
                      color: "#22c55e",
                      fontWeight: "bold",
                      fontSize: "20px",
                    }}
                  >
                    ₹{item.price}
                  </p>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      marginTop: "10px",
                    }}
                  >
                    <button
                      onClick={() =>
                        decreaseQty(item.id)
                      }
                      style={{
                        width: "35px",
                        height: "35px",
                        border: "none",
                        borderRadius: "8px",
                        background: "#ef4444",
                        color: "#fff",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      -
                    </button>

                    <strong>{item.quantity}</strong>

                    <button
                      onClick={() =>
                        increaseQty(item.id)
                      }
                      style={{
                        width: "35px",
                        height: "35px",
                        border: "none",
                        borderRadius: "8px",
                        background: "#22c55e",
                        color: "#fff",
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={() =>
                    removeItem(item.id)
                  }
                  style={{
                    background: "#ef4444",
                    color: "white",
                    border: "none",
                    padding: "8px 14px",
                    borderRadius: "8px",
                    cursor: "pointer",
                    fontSize: "13px",
                    fontWeight: "bold",
                  }}
                >
                  Remove
                </button>
              </div>
            ))}

            <div
              style={{
                background: "#fff",
                padding: "25px",
                borderRadius: "16px",
                boxShadow:
                  "0 2px 12px rgba(0,0,0,0.08)",
              }}
            >
              <h2>Total: ₹{total}</h2>

              <button
                onClick={() =>
                  navigate("/checkout")
                }
                style={{
                  padding: "15px 30px",
                  background: "#22c55e",
                  color: "#fff",
                  border: "none",
                  borderRadius: "10px",
                  fontSize: "16px",
                  cursor: "pointer",
                  marginTop: "10px",
                }}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>

      <BottomNav />
    </>
  );
}

export default Cart;