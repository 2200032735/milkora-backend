function Footer() {
  return (
    <footer
      style={{
        background: "#0f172a",
        color: "white",
        marginTop: "50px",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit,minmax(250px,1fr))",
          gap: "30px",
        }}
      >
        <div>
          <h2>🥛 Milkora</h2>
          <p>
            Fresh dairy products delivered
            directly to your doorstep.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>

          <p>Home</p>
          <p>Cart</p>
          <p>Orders</p>
        </div>

        <div>
          <h3>Contact</h3>

          <p>📧 support@milkora.com</p>
          <p>📞 +91 9390562357</p>
          <p>📍 Hyderabad</p>
        </div>
      </div>

      <hr
        style={{
          margin: "25px 0",
          borderColor: "#334155",
        }}
      />

      <p
        style={{
          textAlign: "center",
        }}
      >
        © 2026 Milkora. All Rights Reserved.
      </p>
    </footer>
  );
}

export default Footer;