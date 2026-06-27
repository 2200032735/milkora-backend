import { useEffect, useState } from "react";
import OrderTimeline from "../components/OrderTimeline";
import { db } from "../firebase";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { useNavigate } from "react-router-dom";

import {
  collection,
  getDocs,
  query,
  where,
  doc,
  updateDoc,
} from "firebase/firestore";

import { auth } from "../firebase";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const q = query(
  collection(db, "orders"),
  where(
    "userEmail",
    "==",
    auth.currentUser?.email
  )
);

const snapshot = await getDocs(q);

    const orderList = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    orderList.sort(
  (a, b) =>
    b.createdAt?.seconds -
    a.createdAt?.seconds
);

    setOrders(orderList);
  };
  const cancelOrder = async (orderId) => {
  try {
    await updateDoc(
      doc(db, "orders", orderId),
      {
        status: "Cancelled",
      }
    );

    alert("Order Cancelled");

    fetchOrders();
  } catch (error) {
    console.log(error);
  }
};
const downloadInvoice = (order) => {
  const doc = new jsPDF();

  // Header
  doc.setFillColor(34, 197, 94);
  doc.rect(0, 0, 210, 35, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.text("MILKORA", 20, 20);

  doc.setFontSize(11);
  doc.text(
    "Fresh Dairy Delivered Daily",
    20,
    28
  );

  // Reset text color
  doc.setTextColor(0, 0, 0);

  // Invoice Title
  doc.setFontSize(18);
  doc.text("INVOICE", 160, 20);

  // Customer Details
  doc.setFontSize(12);

  doc.text(
    `Order ID: ${order.id}`,
    20,
    50
  );

  doc.text(
    `Customer: ${
      order.customerName || "-"
    }`,
    20,
    60
  );

  doc.text(
    `Phone: ${order.phone || "-"}`,
    20,
    70
  );

  doc.text(
    `Address: ${
      order.address || "-"
    }`,
    20,
    80
  );

  doc.text(
    `Payment: ${
      order.paymentMethod || "COD"
    }`,
    20,
    90
  );

  doc.text(
    `Delivery Slot: ${
      order.deliverySlot || "-"
    }`,
    20,
    100
  );

  let total = 0;

  const rows =
    order.products?.map((item) => {
      const qty =
        Number(item.quantity) || 1;

      const price =
        Number(item.price) || 0;

      const subtotal =
        qty * price;

      total += subtotal;

     return [
  item.name,
  qty,
  `Rs. ${price}`,
  `Rs. ${subtotal}`,
];
    }) || [];

  autoTable(doc, {
    startY: 115,
    head: [
      [
        "Product",
        "Qty",
        "Price",
        "Subtotal",
      ],
    ],
    body: rows,
    theme: "grid",
    headStyles: {
      fillColor: [34, 197, 94],
    },
  });

  const finalY =
    doc.lastAutoTable.finalY + 20;

  doc.setFontSize(14);
 doc.text(
  `Total Amount: Rs. ${total}`,
  140,
  finalY
);

  doc.setFontSize(10);
  doc.text(
    "Thank you for choosing Milkora!",
    20,
    finalY + 20
  );

  doc.text(
    "Fresh Dairy Products Delivered to Your Doorstep",
    20,
    finalY + 28
  );

  doc.save(
    `Milkora_Invoice_${order.id}.pdf`
  );
};

  return (
    <div
      style={{
        padding: "30px",
        background: "#f5f5f5",
        minHeight: "100vh",
      }}
    >
      <h1
        style={{
          marginBottom: "30px",
        }}
      >
        📦 My Orders
      </h1>

      {orders.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            marginTop: "100px",
            fontSize: "22px",
            color: "#666",
          }}
        >
          No Orders Found
        </div>
     ) : (
  orders.map((order) => (
    <div
      key={order.id}
  onClick={() =>
    navigate(`/order/${order.id}`)
  }
  style={{
    cursor: "pointer",
              background: "white",
              padding: "12px",
              marginBottom: "12px",
              borderRadius: "16px",
              border: "1px solid #f1f5f9",
              boxShadow:
                "0 4px 12px rgba(0,0,0,0.08)",
            }}
          >
            <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "12px",
  }}
>
  <div
    style={{
      width: "45px",
      height: "45px",
      background: "#dcfce7",
      borderRadius: "12px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "22px",
    }}
  >
    ✓
  </div>

  <div>
  <h3
  style={{
    margin: 0,
    fontSize: "18px",
  }}
>
      {order.status === "Delivered"
        ? "Arrived in 10 mins"
        : order.status}
    </h3>

    <p
  style={{
    margin: "5px 0",
    color: "#22c55e",
    fontWeight: "bold",
    fontSize: "16px",
  }}
>
  ₹
  {order.products?.reduce(
    (sum, item) =>
      sum + Number(item.price),
    0
  )}
</p>
    <p
  style={{
    margin: "3px 0",
    color: "#999",
    fontSize: "12px",
  }}
>
  🕒
  {order.createdAt
    ? new Date(
        order.createdAt.seconds * 1000
      ).toLocaleString()
    : ""}
</p>
<p
  style={{
    margin: 0,
    color: "#666",
    fontSize: "12px",
  }}
>
  Ordered on Milkora
</p>
  </div>
</div>

<div
  style={{
    marginTop: "10px",
    marginBottom: "10px",
    fontSize: "13px",
    color: "#555",
  }}
>
  {order.products?.map((item, index) => (
    <div key={index}>
      • {item.name}
    </div>
  ))}
</div>

           <div
  style={{
    display: "flex",
    gap: "10px",
    marginTop: "15px",
  }}
>
  <button
    onClick={() => downloadInvoice(order)}
    style={{
      flex: 1,
      background: "#22c55e",
      color: "white",
      border: "none",
      padding: "10px",
height: "40px",
fontSize: "13px",
      borderRadius: "10px",
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    Reorder
  </button>

  <button
    onClick={() => downloadInvoice(order)}
    style={{
      flex: 1,
      background: "white",
      color: "#22c55e",
      border: "1px solid #22c55e",
      padding: "12px",
      borderRadius: "10px",
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    Invoice
  </button>
</div>
            {order.status !== "Delivered" &&
 order.status !== "Cancelled" && (
  <button
    onClick={() => cancelOrder(order.id)}
    style={{
      background: "#ef4444",
      color: "white",
      border: "none",
      padding: "10px",
marginTop: "10px",
width: "100%",
height: "40px",
fontSize: "13px",
      borderRadius: "8px",
      cursor: "pointer",
      
      fontWeight: "bold",
    }}
  >
    Cancel Order
  </button>
)}
          </div>
        ))
      )}
    </div>
  );
}

export default MyOrders;