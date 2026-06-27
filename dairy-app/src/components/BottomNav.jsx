import { Link, useLocation } from "react-router-dom";

function BottomNav() {
  const location = useLocation();

  const linkStyle = (path) => ({
    textDecoration: "none",
    color:
      location.pathname === path
        ? "#22c55e"
        : "#666",
    fontWeight: "bold",
    fontSize: "14px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  });

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        background: "white",
        display: "flex",
        justifyContent: "space-around",
        padding: "12px 0",
        boxShadow:
          "0 -2px 10px rgba(0,0,0,0.1)",
        zIndex: 999,
      }}
    >
      <Link to="/home" style={linkStyle("/home")}>
        🏠
        <span>Home</span>
      </Link>

      <Link to="/cart" style={linkStyle("/cart")}>
        🛒
        <span>Cart</span>
      </Link>
      <Link
  to="/categories"
  style={linkStyle("/categories")}
>
  ⊞
<span>Categories</span>
</Link>
    

      <Link
        to="/myorders"
        style={linkStyle("/myorders")}
      >
        📦
        <span>Orders</span>
      </Link>

      <Link
        to="/profile"
        style={linkStyle("/profile")}
      >
        👤
        <span>Profile</span>
      </Link>
    </div>
  );
}

export default BottomNav;