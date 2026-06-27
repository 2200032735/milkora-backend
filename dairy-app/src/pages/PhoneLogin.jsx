import { useState } from "react";
import {
  RecaptchaVerifier,
  signInWithPhoneNumber,
} from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function PhoneLogin() {
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [confirmationResult, setConfirmationResult] =
    useState(null);

  const navigate = useNavigate();

  const sendOTP = async () => {
    try {
      if (!window.recaptchaVerifier) {
        window.recaptchaVerifier =
          new RecaptchaVerifier(
            auth,
            "recaptcha-container",
            {
              size: "normal",
            }
          );
      }

      const result =
        await signInWithPhoneNumber(
          auth,
          phone,
          window.recaptchaVerifier
        );

      setConfirmationResult(result);

      alert("OTP Sent Successfully");
    } catch (error) {
      alert(error.message);
    }
  };

  const verifyOTP = async () => {
    try {
      await confirmationResult.confirm(otp);

      alert("Login Successful");

      navigate("/home");
    } catch (error) {
      alert("Invalid OTP");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "400px",
          background: "#fff",
          padding: "30px",
          borderRadius: "12px",
        }}
      >
        <h2>Login with Mobile OTP</h2>

        <input
          type="tel"
          placeholder="+919876543210"
          value={phone}
          onChange={(e) =>
            setPhone(e.target.value)
          }
          style={{
            width: "100%",
            padding: "12px",
            marginBottom: "15px",
          }}
        />

        <button
          onClick={sendOTP}
          style={{
            width: "100%",
            padding: "12px",
          }}
        >
          Send OTP
        </button>

        <div
          id="recaptcha-container"
          style={{
            marginTop: "20px",
          }}
        />

        {confirmationResult && (
          <>
            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) =>
                setOtp(e.target.value)
              }
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "20px",
              }}
            />

            <button
              onClick={verifyOTP}
              style={{
                width: "100%",
                padding: "12px",
                marginTop: "10px",
              }}
            >
              Verify OTP
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default PhoneLogin;