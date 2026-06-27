import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    fetchOrder();
  }, []);

  const fetchOrder = async () => {
    const snap = await getDoc(
      doc(db, "orders", id)
    );

    if (snap.exists()) {
      setOrder({
        id: snap.id,
        ...snap.data(),
      });
    }
  };

  if (!order) return <h2>Loading...</h2>;

  return (
    <div style={{ padding: "20px" }}>
     <div
  style={{
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    marginBottom: "15px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
  }}
>
  <h2
    style={{
      marginBottom: "10px",
    }}
  >
    {order.status === "Delivered"
      ? "✅ Arrived in 10 mins"
      : order.status}
  </h2>

  <p
    style={{
      color: "#666",
    }}
  >
    Order ID: {order.id}
  </p>
</div>

      <h3>Items Ordered</h3>

{order.products?.map((item, index) => (
  <div
    key={index}
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      background: "#fff",
      padding: "12px",
      borderRadius: "12px",
      marginBottom: "10px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
    }}
  >
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
      }}
    >
      <img
        src={item.image}
        alt={item.name}
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "10px",
          objectFit: "cover",
        }}
      />

      <div>
        <h4
          style={{
            margin: 0,
          }}
        >
          {item.name}
        </h4>

        <p
          style={{
            margin: 0,
            color: "#666",
          }}
        >
          {item.quantity || "1 Unit"}
        </p>
      </div>
    </div>

    <h3>₹{item.price}</h3>
  </div>
))}

      <h2>
        Total ₹
        {order.products?.reduce(
          (sum, item) =>
            sum + Number(item.price),
          0
        )}
      </h2>

      <p>📍 {order.address}</p>
      <p>📞 {order.phone}</p>
    </div>
  );
}

export default OrderDetails;