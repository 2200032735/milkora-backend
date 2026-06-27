function OrderTimeline({ status }) {
  const steps = [
    "Pending",
    "Accepted",
    "Out For Delivery",
    "Delivered",
  ];

  const currentIndex =
    steps.indexOf(status);

  return (
    <div style={{ marginTop: "15px" }}>
      {steps.map((step, index) => (
        <div
          key={step}
          style={{
            color:
              index <= currentIndex
                ? "green"
                : "#999",
            fontWeight: "bold",
            marginBottom: "8px",
          }}
        >
          {index <= currentIndex
            ? "✅"
            : "⭕"}{" "}
          {step}
        </div>
      ))}
    </div>
  );
}

export default OrderTimeline;