import {
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
import logo from "../assets/milkora-logo.png";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";

function Navbar({ search, setSearch }) {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
const [notificationCount, setNotificationCount] =
  useState(0);
  const [locationName, setLocationName] =
    useState("Fetching...");
    const fetchNotifications = async () => {
  const snapshot = await getDocs(
    collection(db, "notifications")
  );

  const count = snapshot.docs.filter(
    (doc) =>
      doc.data().userEmail ===
        auth.currentUser?.email &&
      !doc.data().read
  ).length;

  setNotificationCount(count);
};

  useEffect(() => {
    const unsubscribe =
      onAuthStateChanged(
        auth,
        (currentUser) => {
          setUser(currentUser);

fetchNotifications();
        }
      );

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat =
            position.coords.latitude;

          const lng =
            position.coords.longitude;

          try {
            const response =
              await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
              );

            const data =
              await response.json();

            setLocationName(
              data.address?.suburb ||
                data.address?.village ||
                data.address?.town ||
                data.address?.city ||
                "Your Location"
            );
          } catch (error) {
            console.log(error);
          }
        }
      );
    }
    

    return () => unsubscribe();
  }, []);

  return (
    <div
      style={{
        background: "white",
        padding: "18px 25px",
        borderBottom:
          "1px solid #e5e7eb",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent:
            "space-between",
          alignItems: "center",
        }}
      >
        {/* Left Side */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "18px",
          }}
        >
          <img
            src={logo}
            alt="Milkora"
            style={{
              width: "50px",
              height: "50px",
              borderRadius: "12px",
              objectFit: "cover",
            }}
          />

          <div>
            <h3
              style={{
                margin: 0,
                fontSize: "14px",
                fontWeight: "700",
              }}
            >
              Delivery in 10 mins
            </h3>

            <p
              style={{
                marginTop: "5px",
                marginBottom: 0,
                color: "#555",
                fontSize: "12px",
                fontWeight: "500",
              }}
            >
              📍 {locationName} ▼
            </p>
          </div>
        </div>

        {/* Right Side */}
       <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "12px",
  }}
>
  <div
    onClick={() =>
      navigate("/notifications")
    }
    style={{
      position: "relative",
      width: "38px",
      height: "38px",
      borderRadius: "50%",
      background: "#f3f4f6",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      fontSize: "18px",
    }}
  >
    🔔

    <span
      style={{
        position: "absolute",
        top: "-2px",
        right: "-2px",
        background: "red",
        color: "white",
        width: "16px",
        height: "16px",
        borderRadius: "50%",
        fontSize: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
     {notificationCount}
    </span>
  </div>

  <div
    onClick={() =>
      navigate("/profile")
    }
    style={{
      width: "38px",
      height: "38px",
      borderRadius: "50%",
      background: "#2563eb",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      fontSize: "20px",
      fontWeight: "bold",
    }}
  >
    {user?.email
      ?.charAt(0)
      .toUpperCase()}
  </div>
</div>
      </div>

     {location.pathname !== "/cart" && (
  <div
    style={{
      marginTop: "18px",
    }}
  >
    <input
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  placeholder='Search "Milk, Paneer, Cheese"'
  style={{
        width: "100%",
        padding: "15px",
        borderRadius: "14px",
        border: "1px solid #e5e7eb",
        background: "#f8fafc",
        fontSize: "15px",
        outline: "none",
      }}
    />
  </div>
)}
    </div>
  );
}

export default Navbar;