import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase";

export default function AdminDashboard() {
 const [stats, setStats] = useState({
  users: 0,
  orders: 0,
  revenue: 0,
  products: 0,
  pending: 0,
  delivered: 0,
});

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      // Users
      const usersSnap = await getDocs(collection(db, "users"));

      // Orders
      const ordersSnap = await getDocs(collection(db, "orders"));

      // Products
      const productsSnap = await getDocs(collection(db, "products"));
let revenue = 0;
let pending = 0;
let delivered = 0;

ordersSnap.forEach((doc) => {
  const order = doc.data();

  if (order.status === "Pending") {
    pending++;
  }

  if (order.status === "Delivered") {
    delivered++;
  }

  if (order.products) {
    order.products.forEach((product) => {
      revenue +=
        (product.price || 0) *
        (product.quantity || 0);
    });
  }
});

      setStats({
  users: usersSnap.size,
  orders: ordersSnap.size,
  products: productsSnap.size,
  revenue,
  pending,
  delivered,
});
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Admin Dashboard</h2>

      <div className="row g-4">

        <div className="col-md-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h6>Total Users</h6>
              <h2>{stats.users}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h6>Total Orders</h6>
              <h2>{stats.orders}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h6>Total Products</h6>
              <h2>{stats.products}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow border-0 bg-success text-white">
            <div className="card-body text-center">
              <h6>Total Revenue</h6>
              <h2>₹{stats.revenue}</h2>
            </div>
          </div>
          <div className="col-md-3">
  <div
    className="card border-0 shadow"
    style={{
      background: "#f59e0b",
      color: "white",
    }}
  >
    <div className="card-body text-center">
      <h6>Pending Orders</h6>
      <h2>{stats.pending}</h2>
    </div>
  </div>
</div>

<div className="col-md-3">
  <div
    className="card border-0 shadow"
    style={{
      background: "#22c55e",
      color: "white",
    }}
  >
    <div className="card-body text-center">
      <h6>Delivered Orders</h6>
      <h2>{stats.delivered}</h2>
    </div>
  </div>
</div>
        </div>

      </div>
    </div>
  );
}