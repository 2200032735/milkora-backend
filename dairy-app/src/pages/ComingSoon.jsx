import { useNavigate } from "react-router-dom";

function ComingSoon() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f8fafc",
        textAlign: "center",
        padding: "20px",
      }}
    >
      <h1 style={{ fontSize: "70px" }}>🍦</h1>

      <h1>Coming Soon</h1>

      <p style={{ color: "#666" }}>
        Ice Creams will be available very soon.
      </p>

      <button
        onClick={() => navigate("/categories")}
        style={{
          marginTop: "20px",
          padding: "12px 25px",
          background: "#22c55e",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "bold",
        }}
      >
        Back to Categories
      </button>
    </div>
  );
}

export default ComingSoon;