import { useState } from "react";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../firebase";
import { doc, setDoc } from "firebase/firestore";
import logo from "../assets/milkora-logo.png";

function Signup() {
const [name, setName] = useState("");
const [phone, setPhone] = useState("");

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] =
    useState("");

  const navigate = useNavigate();
 

  const handleSignup = async () => {
    try {
   if (
  !name ||
  !phone ||
  !password ||
  !confirmPassword
){
        alert("Please fill all fields");
        return;
      }

      if (password !== confirmPassword) {
        alert("Passwords do not match");
        return;
      }
     

      const userCredential =
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

     await setDoc(
  doc(
    db,
    "users",
    userCredential.user.uid
  ),
{
  uid: userCredential.user.uid,
  name: name,
  phone: phone,
  email: email || "",
  createdAt: new Date(),
}
);     
if (email) {
  await sendEmailVerification(
    userCredential.user
  );
}   

  if (email) {
  alert(
    "Account created successfully. Verification email sent."
  );
} else {
  alert(
    "Account created successfully."
  );
}

      navigate("/");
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

          <h1>Create Milkora Account</h1>
        </div>

        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        />
<input
  type="tel"
  placeholder="Mobile Number"
  value={phone}
  onChange={(e) => setPhone(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ddd",
    borderRadius: "8px",
  }}
/>




        <input
          type="email"
          placeholder="Email (Optional)"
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
          }}
        />

        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) =>
            setConfirmPassword(
              e.target.value
            )
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "20px",
            border: "1px solid #ddd",
            borderRadius: "8px",
          }}
        />

        <button
          onClick={handleSignup}
          style={{
            width: "100%",
            padding: "14px",
            background: "#22c55e",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "16px",
          }}
        >
          Create Account
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#666",
          }}
        >
          Already have an account?{" "}
          <span
            onClick={() => navigate("/")}
            style={{
              color: "#22c55e",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default Signup;