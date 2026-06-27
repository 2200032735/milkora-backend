import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

function DeliveryDashboard() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetchOrders();
  }, []);
const fetchOrders = async () => {
  try {
    const snapshot = await getDocs(
      collection(db, "orders")
    );

    const data = snapshot.docs
      .map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      .filter(
        (order) =>
          order.deliveryBoy ===
          "ravi@gmail.com"
      );

    setOrders(data);
  } catch (error) {
    console.log(error);
  }
};

  const markDelivered = async (id) => {
    try {
      await updateDoc(
        doc(db, "orders", id),
        {
          status: "Delivered",
        }
      );

      fetchOrders();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "20px",
        background: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <h1>🚚 Delivery Dashboard</h1>

      <h2>Total Orders: {orders.length}</h2>

      {orders.length === 0 ? (
        <h3>No Orders Found</h3>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: "white",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "12px",
              boxShadow:
                "0 2px 10px rgba(0,0,0,0.1)",
            }}
          >
            <h3>{order.customerName}</h3>

            <p>📞 {order.phone}</p>

            <p>📍 {order.address}</p>

            <p>
              Status:
              <strong>
                {" "}
                {order.status}
              </strong>
            </p>

            {order.latitude &&
              order.longitude && (
                <a
                  href={`https://www.google.com/maps?q=${order.latitude},${order.longitude}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  📍 Open Location
                </a>
              )}

            <br />
            <br />

            <button
              onClick={() =>
                markDelivered(order.id)
              }
              style={{
                background: "#22c55e",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Mark Delivered
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default DeliveryDashboard;