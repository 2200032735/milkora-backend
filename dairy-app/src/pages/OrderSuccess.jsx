import { useLocation, useNavigate } from "react-router-dom";

function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    amount,
    deliverySlot,
    paymentMethod,
  } = location.state || {};

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "15px",
          textAlign: "center",
          width: "400px",
        }}
      >
        <h1>✅ Order Placed Successfully</h1>

        <h3>Amount: ₹{amount}</h3>

        <p>
          Delivery Slot: {deliverySlot}
        </p>

        <p>
          Payment Method: {paymentMethod}
        </p>

        <button
          onClick={() => navigate("/home")}
          style={{
            background: "#22c55e",
            color: "white",
            border: "none",
            padding: "12px 20px",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;