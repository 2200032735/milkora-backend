import { useEffect, useState } from "react";
import { deleteDoc } from "firebase/firestore";
import {
  collection,
  getDocs,
  doc,
  updateDoc,
  addDoc,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase";

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [deliveryBoys, setDeliveryBoys] =
  useState([]);
  const [search, setSearch] =
  useState("");

 useEffect(() => {
  fetchOrders();
  fetchDeliveryBoys();
}, []);

  const fetchOrders = async () => {
    try {
      const snapshot = await getDocs(
        collection(db, "orders")
      );

    const orderList = snapshot.docs.map((doc) => ({
  id: doc.id,
  ...doc.data(),
}));

orderList.sort(
  (a, b) =>
    b.createdAt?.toDate() - a.createdAt?.toDate()
);


      setOrders(orderList);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchDeliveryBoys = async () => {
  try {
    const snapshot = await getDocs(
      collection(db, "deliveryBoys")
    );

    const data = snapshot.docs.map(
      (doc) => ({
        id: doc.id,
        ...doc.data(),
      })
    );

    setDeliveryBoys(data);
  } catch (error) {
    console.error(error);
  }
};
const updateStatus = async (
  orderId,
  status,
  order
) => {
  try {
    await updateDoc(
      doc(db, "orders", orderId),
      {
        status,
      }
    );

   const notificationRef = doc(
  db,
  "notifications",
  order.userEmail
);

await setDoc(notificationRef, {
  userEmail: order.userEmail,
  message: `Your order is now ${status}`,
  createdAt: new Date(),
  read: false,
});

    fetchOrders();
  } catch (error) {
    console.error(error);
  }
};
  const deleteOrder = async (id) => {
  if (
    window.confirm(
      "Delete this order?"
    )
  ) {
    await deleteDoc(
      doc(db, "orders", id)
    );

    fetchOrders();
  }
};

  const totalOrders = orders.length;

  const pendingOrders = orders.filter(
    (order) =>
      (order.status || "Pending") ===
      "Pending"
  ).length;

  const deliveredOrders = orders.filter(
    (order) =>
      order.status === "Delivered"
  ).length;
  const customerCount = new Set(
  orders.map(
    (order) => order.customerName
  )
).size;

  const revenue = orders.reduce(
    (total, order) => {
      const orderTotal =
        order.products?.reduce(
          (sum, item) =>
            sum + Number(item.price || 0),
          0
        ) || 0;

      return total + orderTotal;
    },
    0
  );

  return (
    <div
      style={{
        padding: "30px",
        background: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
     <div
  style={{
    background:
      "linear-gradient(135deg,#22c55e,#16a34a)",
    color: "white",
    padding: "25px",
    borderRadius: "15px",
    marginBottom: "25px",
  }}
>
  <h1>📦 Milkora Admin Dashboard</h1>
  <p>
    Manage orders, revenue and
    deliveries
  </p>
</div>
      <input
  type="text"
  placeholder="Search Customer..."
  value={search}
  onChange={(e) =>
    setSearch(e.target.value)
  }
  style={{
    width: "100%",
    padding: "14px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    marginBottom: "25px",
    fontSize: "16px",
  }}
/>

      {/* Statistics Cards */}

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(220px,1fr))",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Total Orders</h3>
          <h1>{totalOrders}</h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Pending Orders</h3>
          <h1>{pendingOrders}</h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Delivered Orders</h3>
          <h1>{deliveredOrders}</h1>
        </div>

        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Total Revenue</h3>
          <h1>₹{revenue}</h1>
        </div>
      </div>
      <div
  style={{
    background: "white",
    padding: "20px",
    borderRadius: "15px",
    boxShadow:
      "0 2px 10px rgba(0,0,0,0.1)",
  }}
>
  <h3>Total Customers</h3>
  <h1>{customerCount}</h1>
</div>

      {/* Orders List */}
{orders
  .filter((order) =>
    order.customerName
      ?.toLowerCase()
      .includes(search.toLowerCase())
  )
  .slice(0, 20)
  .map((order) => (
        <div
          key={order.id}
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "15px",
            marginBottom: "20px",
            boxShadow:
              "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h2>{order.customerName}</h2>

          <p>
            📞 {order.phone}
          </p>

          <p>
            📍 {order.address}
          </p>

          <p>
            📮 {order.pincode}
          </p>
          {order.latitude && order.longitude && (
  <a
    href={`https://www.google.com/maps?q=${order.latitude},${order.longitude}`}
    target="_blank"
    rel="noreferrer"
    style={{
      display: "inline-block",
      background: "#22c55e",
      color: "white",
      padding: "10px 15px",
      borderRadius: "8px",
      textDecoration: "none",
      marginBottom: "15px",
    }}
  >
    📍 Open Location
  </a>
)}

          <p>
  Status:
  <span
    style={{
      marginLeft: "10px",
      padding: "6px 12px",
      borderRadius: "20px",
      color: "white",
      fontWeight: "bold",
      background:
        order.status === "Pending"
          ? "#f59e0b"
          : order.status === "Accepted"
          ? "#3b82f6"
          : order.status ===
            "Out For Delivery"
          ? "#8b5cf6"
          : "#22c55e",
    }}
  >
    {order.status || "Pending"}
  </span>
</p>


          <select
            value={
              order.status || "Pending"
            }
            onChange={(e) =>
  updateStatus(
    order.id,
    e.target.value,
    order
  )
}
            style={{
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "15px",
            }}
          >
            <option value="Pending">
              Pending
            </option>

            <option value="Accepted">
              Accepted
            </option>

            <option value="Out For Delivery">
              Out For Delivery
            </option>

            <option value="Delivered">
              Delivered
            </option>
          </select>
          <button
  onClick={() =>
    deleteOrder(order.id)
  }
  style={{
    background: "#ef4444",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "15px",
  }}
>
  Delete Order
</button>
<select
  value={order.deliveryBoy || ""}
  onChange={async (e) => {
    await updateDoc(
      doc(db, "orders", order.id),
      {
        deliveryBoy: e.target.value,
      }
    );

    fetchOrders();
  }}
  style={{
    padding: "10px",
    borderRadius: "8px",
    marginTop: "10px",
    marginBottom: "15px",
    width: "100%",
  }}
>
  <option value="">
    Assign Delivery Boy
  </option>

  {deliveryBoys.map((boy) => (
    <option
      key={boy.id}
      value={boy.email}
    >
      {boy.name}
    </option>
  ))}
</select>
          <h4>Products Ordered</h4>

          {order.products?.map(
            (product, index) => (
              <div key={index}>
                • {product.name} - ₹
                {product.price}
              </div>
            )
          )}
        </div>
      ))}
    </div>
  );
}

export default AdminOrders;