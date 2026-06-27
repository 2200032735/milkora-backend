import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
} from "firebase/firestore";
import { db, auth } from "../firebase";

function Notifications() {
  const [notifications, setNotifications] =
    useState([]);

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    const snapshot = await getDocs(
      collection(db, "notifications")
    );

    const data = snapshot.docs
      .map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      .filter(
        (n) =>
          n.userEmail ===
          auth.currentUser?.email
      );

   setNotifications(data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>🔔 Notifications</h2>

      {notifications.map((item) => (
        <div
          key={item.id}
          style={{
            background: "white",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
          }}
        >
          {item.message}
        </div>
      ))}
    </div>
  );
}

export default Notifications;