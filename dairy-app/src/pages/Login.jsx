import { useState } from "react";
import {
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import {
  collection,
  getDocs,
} from "firebase/firestore";
import logo from "../assets/milkora-logo.png";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
  try {
    let loginEmail = email;

    // If user entered phone number
    if (/^\d+$/.test(email)) {
      const usersSnapshot =
        await getDocs(
          collection(db, "users")
        );

      const userDoc =
        usersSnapshot.docs.find(
          (doc) =>
            doc.data().phone === email
        );

      if (!userDoc) {
        alert(
          "Mobile number not found"
        );
        return;
      }

      loginEmail =
        userDoc.data().email;
    }

    const userCredential =
      await signInWithEmailAndPassword(
        auth,
        loginEmail,
        password
      );


    alert("Login Successful");

    navigate("/home");
  } catch (error) {
    alert(error.message);
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: "420px",
          maxWidth: "100%",
          background: "#fff",
          padding: "35px",
          borderRadius: "15px",
          boxShadow:
            "0 4px 15px rgba(0,0,0,0.1)",
        }}
      >
       <div
  style={{
    textAlign: "center",
    marginBottom: "25px",
  }}
>
  <img
    src={logo}
    alt="Milkora"
    style={{
      width: "180px",
      maxWidth: "100%",
      marginBottom: "15px",
    }}
  />

  <h1>Milkora Login</h1>
</div>

        <input
          type="email"
          placeholder="Email or Mobile Number"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            fontSize: "16px",
          }}
        />

        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            fontSize: "16px",
          }}
        />
        <p
  onClick={() => navigate("/forgot-password")}
  style={{
    textAlign: "right",
    color: "#2563eb",
    cursor: "pointer",
    marginBottom: "15px",
    fontWeight: "500",
  }}
>
  Forgot Password?
</p>

        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "14px",
            background: "#22c55e",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "16px",
            fontWeight: "bold",
          }}
        >
          Login
        </button>
     

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#666",
          }}
        >
          Don't have an account?{" "}
          <span
            onClick={() =>
              navigate("/signup")
            }
            style={{
              color: "#22c55e",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Sign Up
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;