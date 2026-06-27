import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import {
  doc,
  getDoc,
  updateDoc,
} from "firebase/firestore";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";


function Profile() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] =
    useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const user = auth.currentUser;

      if (!user) return;

      const docRef = doc(
        db,
        "users",
        user.uid
      );

      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setName(docSnap.data().name || "");
        setEmail(docSnap.data().email || "");
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
    }
  };

  const saveProfile = async () => {
    try {
      const user = auth.currentUser;

      await updateDoc(
        doc(db, "users", user.uid),
        {
          name,
        }
      );

      alert("Profile Updated");
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);

      alert("Logged Out Successfully");

      navigate("/");
    } catch (error) {
      console.log(error);
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div
      className="container"
      style={{
        maxWidth: "600px",
        marginTop: "30px",
        marginBottom: "100px",
      }}
    >
      <div className="card shadow p-4">
        <h2 className="mb-4">
          👤 My Profile
        </h2>

        <label>Name</label>

        <input
          className="form-control mb-3"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <label>Email</label>

        <input
          className="form-control mb-4"
          value={email}
          disabled
        />

        <button
          className="btn btn-success w-100 mb-3"
          onClick={saveProfile}
        >
          Save Changes
        </button>
        <button
  onClick={() => navigate("/addresses")}
  className="bg-blue-500 text-white px-4 py-2 rounded w-full mb-3"
>
  Saved Addresses
</button>

        <button
          className="btn btn-danger w-100"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>
        <div
  style={{
    background: "#fff",
    padding: "18px",
    borderRadius: "16px",
    marginTop: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.08)",
  }}
>
  <h3
    style={{
      marginBottom: "15px",
      color: "#111827",
    }}
  >
    🎧 Help & Support
  </h3>

  <div
    style={{
      marginBottom: "12px",
      padding: "12px",
      background: "#f9fafb",
      borderRadius: "10px",
    }}
  >
    <p
      style={{
        margin: 0,
        fontWeight: "600",
      }}
    >
      📞 Call Support
    </p>

    <p
      style={{
        margin: "5px 0 0",
        color: "#22c55e",
      }}
    >
      +91 9390562357
    </p>

    <p
      style={{
        margin: "5px 0 0",
        color: "#22c55e",
      }}
    >
      +91 8328422709
    </p>
  </div>

  <div
    style={{
      padding: "12px",
      background: "#f9fafb",
      borderRadius: "10px",
    }}
  >
    <p
      style={{
        margin: 0,
        fontWeight: "600",
      }}
    >
      📧 Email Support
    </p>

    <p
      style={{
        margin: "5px 0 0",
        color: "#2563eb",
      }}
    >
      milkora@gmail.com
    </p>
  </div>
  <button
  onClick={() =>
    window.open(
      "https://wa.me/919390562357",
      "_blank"
    )
  }
  style={{
    width: "100%",
    marginTop: "15px",
    background: "#25D366",
    color: "white",
    border: "none",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "bold",
    cursor: "pointer",
    fontSize: "15px",
  }}
>
  💬 Chat on WhatsApp
</button> 

</div>
      </div>
    </div>
  );
}

export default Profile;