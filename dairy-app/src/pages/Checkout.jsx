import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";
import { db } from "../firebase";
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { auth } from "../firebase";
import emailjs from "@emailjs/browser";

function Checkout() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState(""); 
  const [pincode, setPincode] = useState("");
  const [addresses, setAddresses] = useState([]);
const [selectedAddress, setSelectedAddress] = useState(null);
const [coupon, setCoupon] =
  useState("");

const [discount, setDiscount] =
  useState(0);

const [deliverySlot, setDeliverySlot] =
  useState("6 AM - 8 AM");
  const [paymentMethod, setPaymentMethod] =
  useState("COD");
  const [showCoupons, setShowCoupons] =
  useState(false);
  const [isFirstOrder, setIsFirstOrder] =
  useState(false);
  const [latitude, setLatitude] = useState(null);
const [longitude, setLongitude] = useState(null);
const STORE_LAT = 17.4546;
const STORE_LNG = 78.1355;
  const navigate = useNavigate();
  const { cart, setCart } = useContext(CartContext);
  console.log("Cart Data:", cart);


const total = cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
const sendOrderEmail = async (paymentType) => {
  const orderItems = cart
    .map((item) => `${item.name} x ${item.quantity}`)
    .join(", ");

  try {
    await emailjs.send(
      "service_nthvk9c",
      "template_ldaw3vr",
      {
        customer_name: selectedAddress?.name || name,
        phone: selectedAddress?.phone || phone,
        address: selectedAddress?.address || address,
        payment: paymentType,
        amount: finalAmount,
        items: orderItems,
      },
      "yojyCIbeZ9CQxg7RE"
    );

    console.log("Order email sent successfully");
  } catch (error) {
    console.log("Email Error:", error);
  }
};

  useEffect(() => {
  const loadAddresses = async () => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "addresses"),
      where("userId", "==", auth.currentUser.uid)
    );

    const snapshot = await getDocs(q);

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setAddresses(data);

    if (data.length > 0) {
      setSelectedAddress(data[0]);
    }
  };

  loadAddresses();
  checkFirstOrder();
  if (navigator.geolocation) {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      setLatitude(position.coords.latitude);
      setLongitude(position.coords.longitude);
    },
    (error) => {
      console.log(error);
    }
  );
}
}, []);
const handleOnlinePayment = async () => {


  console.log("Latitude:", latitude);
  console.log("Longitude:", longitude);

  const options = {
  
    key: "rzp_live_T6bv9ZYn5cCHT4",

    amount: total * 100,

    currency: "INR",

    name: "Milkora",

    description: "Milkora Order Payment",

    handler: async function (response) {
      try {
        await addDoc(collection(db, "orders"), {
          customerName:
            selectedAddress?.name || name,

          phone:
            selectedAddress?.phone || phone,

          address:
            selectedAddress?.address || address,

          city:
            selectedAddress?.city || "",

          pincode:
            selectedAddress?.pincode || pincode,

          deliverySlot,

          products: cart,

          paymentMethod: "ONLINE",

          paymentId:
            response.razorpay_payment_id,

          status: "Paid",

          total: finalAmount,

coupon,

discount,

          createdAt: new Date(),

          userEmail:
            auth.currentUser.email,
            latitude,
longitude,
        });
        const orderDetails = cart
  .map(
    (item) =>
      `${item.name} x ${item.quantity}`
  )
  .join("%0A");

const whatsappMessage = `
🛒 New Milkora Order

👤 Customer:
${selectedAddress?.name || name}

📞 Phone:
${selectedAddress?.phone || phone}

🏠 Address:
${selectedAddress?.address || address}

💰 Amount:
₹${finalAmount}

📦 Products:
${orderDetails}

📍 Location:
https://maps.google.com/?q=${latitude},${longitude}
`;

window.open(
  `https://wa.me/919390562357?text=${encodeURIComponent(
    whatsappMessage
  )}`,
  "_blank"
);
await sendOrderEmail("ONLINE");

       setCart([]);
localStorage.removeItem("cart");

alert("Payment Successful");

navigate("/home")
      } catch (err) {
        console.log(err);
      }
    },

    prefill: {
      name:
        selectedAddress?.name || name,

      contact:
        selectedAddress?.phone || phone,

      email:
        auth.currentUser.email,
    },

    theme: {
      color: "#22c55e",
    },
  };

  const razor = new window.Razorpay(options);

  razor.open();
};
const applyCoupon = () => {
  if (coupon === "FIRSTORDER") {
    setDiscount((total + (deliveryCharge > 0 ? deliveryCharge : 0)) * 0.1);
    alert("10% First Order Discount Applied");
  } else if (coupon === "SAVE5") {
    if (total >= 299) {
      setDiscount(total * 0.05);
      alert("5% Discount Applied");
    } else {
      alert("Minimum order ₹299 required");
      setCoupon("");
      setDiscount(0);
    }
  } else {
    alert("Invalid Coupon");
  }
};
const checkFirstOrder = async () => {
  const q = query(
    collection(db, "orders"),
    where(
      "userEmail",
      "==",
      auth.currentUser?.email
    )
  );

  const snapshot = await getDocs(q);

  setIsFirstOrder(snapshot.empty);
};
const getDeliveryCharge = (distance) => {
  if (distance <= 3) return 0;
  if (distance <= 5) return 18;
  if (distance <= 10) return 35;
  if (distance <= 20) return 55;
  if (distance <= 35) return 90;

  return -1;
};
const calculateDistance = (
  lat1,
  lon1,
  lat2,
  lon2
) => {
  const R = 6371;

  const dLat =
    ((lat2 - lat1) * Math.PI) / 180;

  const dLon =
    ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) *
      Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c =
    2 * Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  return R * c;
};
const distance =
  latitude && longitude
    ? calculateDistance(
        STORE_LAT,
        STORE_LNG,
        latitude,
        longitude
      )
    : 0;

const deliveryCharge =
  getDeliveryCharge(distance);

const finalAmount =
  total - discount +
  (deliveryCharge > 0
    ? deliveryCharge
    : 0);


const placeOrder = async () => {
  

  if (cart.length === 0) {
    alert("Cart is empty");
    return;
  }

  if (
    !(selectedAddress?.phone || phone) ||
    !(selectedAddress?.address || address)
  ) {
    alert("Please select or enter address details");
    return;
  }

  console.log("Latitude:", latitude);
  console.log("Longitude:", longitude);
  if (deliveryCharge === -1) {
  alert(
    "Sorry, Milkora does not deliver above 35 KM."
  );
  return;
}

  try {
    await addDoc(collection(db, "orders"), {
  customerName:
    selectedAddress?.name || name,

  phone:
    selectedAddress?.phone || phone,

  address:
    selectedAddress?.address || address,

  city:
    selectedAddress?.city || "",

  pincode:
    selectedAddress?.pincode || pincode,

  deliverySlot,
products: cart,

total: finalAmount,
deliveryCharge,
distance,

coupon,

discount,

paymentMethod,

  status: "Pending",

  createdAt: new Date(),

  userEmail: auth.currentUser.email,
  latitude,
longitude,
});
const orderDetails = cart
  .map(
    (item) =>
      `${item.name} x ${item.quantity}`
  )
  .join("%0A");

const whatsappMessage = `
🛒 New Milkora Order

👤 Customer:
${selectedAddress?.name || name}

📞 Phone:
${selectedAddress?.phone || phone}

🏠 Address:
${selectedAddress?.address || address}

💰 Amount:
₹${finalAmount}

📦 Products:
${orderDetails}

📍 Location:
https://maps.google.com/?q=${latitude},${longitude}
`;

window.open(
  `https://wa.me/919390562357?text=${encodeURIComponent(
    whatsappMessage
  )}`,
  "_blank"
);

await sendOrderEmail("COD");

setCart([]);
localStorage.removeItem("cart");
    alert("Order Placed Successfully");

   navigate("/home")
  } catch (error) {
    console.error("Order Save Error:", error);
alert(error.message);
    alert("Failed to place order");
  }
};

 return (
  <div
    style={{
      minHeight: "100vh",
      background: "#f5f5f5",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <div
      style={{
        background: "white",
        padding: "30px",
       width: "95%",
maxWidth: "500px",
        borderRadius: "15px",
        boxShadow: "0 0 15px rgba(0,0,0,0.1)",
      }}
    >
      <div
  style={{
    background: "#22c55e",
    color: "white",
    padding: "20px",
    borderRadius: "15px",
    marginBottom: "20px",
    textAlign: "center",
  }}
>
  <h2 style={{ margin: 0 }}>🥛 Milkora Checkout</h2>
  <p style={{ margin: "5px 0 0 0" }}>
    Fresh Dairy Delivered Fast
  </p>
</div>
     <h2
  style={{
    textAlign: "left",
    marginBottom: "15px",
  }}
>
  Delivery Details
</h2>
      
    <button
  onClick={() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitude(position.coords.latitude);
        setLongitude(position.coords.longitude);

        alert(
          `Location Captured:
${position.coords.latitude},
${position.coords.longitude}`
        );
      },
      (error) => {
        alert(error.message);
      }
    );
  }}
  style={{
    width: "100%",
    background: "#e8fdf1",
    color: "#16a34a",
    border: "2px solid #22c55e",
    padding: "12px",
    borderRadius: "10px",
    fontWeight: "bold",
    marginBottom: "15px",
    cursor: "pointer",
  }}
>
  📍 Use Current Location
</button>


<div
  style={{
    background: "#f0fdf4",
    padding: "12px",
    borderRadius: "10px",
    marginBottom: "15px",
    border: "1px solid #bbf7d0",
  }}
>
  <strong>
    🚚 Delivery Distance:
    {distance.toFixed(1)} KM
  </strong>

  <br />

  <strong>
    💰 Delivery Fee:
    ₹
    {deliveryCharge === -1
      ? "Not Available"
      : deliveryCharge}
  </strong>
</div>

      <input
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      <input
        placeholder="Phone Number"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      <textarea
        placeholder="Delivery Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />

      <input
        placeholder="Pincode"
        value={pincode}
        onChange={(e) => setPincode(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          borderRadius: "8px",
          border: "1px solid #ccc",
        }}
      />
      <h3 style={{ marginBottom: "10px" }}>
  Select Saved Address
</h3>

{addresses.map((item) => (
  <div
    key={item.id}
    onClick={() => setSelectedAddress(item)}
   style={{
  border:
    selectedAddress?.id === item.id
      ? "2px solid #22c55e"
      : "1px solid #ddd",

  background:
    selectedAddress?.id === item.id
      ? "#f0fdf4"
      : "#fff",

  padding: "15px",

  borderRadius: "12px",

  marginBottom: "12px",

  cursor: "pointer",

  boxShadow:
    "0 2px 8px rgba(0,0,0,0.05)",
}}
  >
    <strong>{item.type}</strong>

    <p>{item.name}</p>

    <p>{item.phone}</p>

    <p>{item.address}</p>

    <p>{item.city}</p>

    <p>{item.pincode}</p>
  </div>
))}

      {/* Saved Addresses Block Ends Here */}

<h3>Delivery Slot</h3>

<select
  value={deliverySlot}
  onChange={(e) =>
    setDeliverySlot(e.target.value)
  }
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "8px",
  }}
>
  <option>6 AM - 8 AM</option>
  <option>8 AM - 10 AM</option>
  <option>10 AM - 12 PM</option>
  <option>4 PM - 6 PM</option>
</select>
<h3
  style={{
    color: "#22c55e",
    marginTop: "20px",
  }}
>
  Total Amount: ₹{total}
</h3>
<div
  style={{
    background: "#f8fafc",
    padding: "15px",
    borderRadius: "12px",
    marginTop: "20px",
    marginBottom: "20px",
  }}
>
 <h3>🧾 Order Summary</h3>

<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  }}
>
  <span>Items Total</span>
  <span>₹{total}</span>
</div>

<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  }}
>
  <span>Delivery Fee</span>
  <span>₹{deliveryCharge}</span>
</div>

<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  }}
>
  <span>Discount</span>
  <span>-₹{discount}</span>
</div>

<hr />

<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    fontWeight: "bold",
    fontSize: "20px",
    color: "#22c55e",
  }}
>
  <span>To Pay</span>
  <span>₹{finalAmount}</span>
</div>
</div>
<div
  onClick={() =>
    setShowCoupons(true)
  }
  style={{
    background: "white",
    padding: "15px",
    borderRadius: "12px",
    marginBottom: "20px",
    cursor: "pointer",
    border: "1px solid #ddd",
    display: "flex",
    justifyContent:
      "space-between",
    alignItems: "center",
  }}
>
  <div>
    <h4
      style={{
        margin: 0,
      }}
    >
      🏷️ Apply Coupon
    </h4>
<p
  style={{
    margin: 0,
    color: coupon
      ? "#16a34a"
      : "#666",
    fontWeight: "bold",
  }}
>
  {coupon
    ? `✅ ${coupon} Applied`
    : "View Coupons"}
</p>

  </div>

  <span
    style={{
      fontSize: "22px",
    }}
  >
    ›
  </span>
</div>
{coupon && (
  <div
    style={{
      background: "#f0fdf4",
      border: "1px solid #22c55e",
      padding: "12px",
      borderRadius: "10px",
      marginBottom: "20px",
      display: "flex",
      justifyContent:
        "space-between",
      alignItems: "center",
    }}
  >
    <div>
      <strong>
        🎉 {coupon}
      </strong>

      <p
        style={{
          margin: 0,
          color: "#16a34a",
        }}
      >
        You saved ₹{discount}
      </p>
    </div>

    <button
      onClick={() => {
        setCoupon("");
        setDiscount(0);
      }}
      style={{
        background: "#ef4444",
        color: "white",
        border: "none",
        padding: "8px 12px",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      Remove
    </button>
  </div>
)}
{showCoupons && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(0,0,0,0.6)",
      zIndex: 999,
      display: "flex",
      justifyContent: "center",
      alignItems: "flex-end",
    }}
  >
    <div
      style={{
        background: "white",
        width: "100%",
        maxWidth: "500px",
        borderTopLeftRadius: "25px",
        borderTopRightRadius: "25px",
        padding: "20px",
        maxHeight: "80vh",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          width: "60px",
          height: "5px",
          background: "#ddd",
          borderRadius: "20px",
          margin: "0 auto 20px",
        }}
      />

      <h2>🏷️ Apply Coupon</h2>

      {/* FIRST ORDER */}
      {isFirstOrder && (
<div
        style={{
          border: "2px dashed #22c55e",
          background: "#f0fdf4",
          borderRadius: "15px",
          padding: "15px",
          marginBottom: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h3
            style={{
              margin: 0,
              color: "#16a34a",
            }}
          >
            🎉 FIRSTORDER
          </h3>

          <p
            style={{
              margin: "5px 0",
            }}
          >
            Get 10% OFF on your first order
          </p>
        </div>

        <button
          onClick={() => {
  setCoupon("FIRSTORDER");
 setDiscount((total + (deliveryCharge > 0 ? deliveryCharge : 0)) * 0.1);
  setShowCoupons(false);
}}
          style={{
            background: "#22c55e",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "10px",
            fontWeight: "bold",
          }}
        >
          APPLY
        </button>
      </div>
      )}

      {/* SAVE50 */}
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "15px",
          padding: "15px",
          marginBottom: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
         <h3 style={{ margin: 0 }}>
  🛒 SAVE5
</h3>

<p
  style={{
    margin: "5px 0",
  }}
>
  5% OFF on orders above ₹299
</p>
        </div>

        <button
         onClick={() => {
  if (total >= 299) {
    setCoupon("SAVE5");
    setDiscount(total * 0.05);
  } else {
    alert("Minimum order ₹299 required");
  }

  setShowCoupons(false);
}}  
          style={{
            background: "#22c55e",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "10px",
            fontWeight: "bold",
          }}
        >
          APPLY
        </button>
      </div>

      {/* MILK10 */}
      <div
        style={{
          border: "1px solid #ddd",
          borderRadius: "15px",
          padding: "15px",
          marginBottom: "15px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <h3 style={{ margin: 0 }}>
            🥛 MILK10
          </h3>

          <p
            style={{
              margin: "5px 0",
            }}
          >
            Get 10% OFF On First Order
          </p>
        </div>

        <button
          onClick={() => {
            setCoupon("MILK10");
            setDiscount(total * 0.1);
            setShowCoupons(false);
          }}
          style={{
            background: "#22c55e",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "10px",
            fontWeight: "bold",
          }}
        >
          APPLY
        </button>
      </div>

      <button
        onClick={() =>
          setShowCoupons(false)
        }
        style={{
          width: "100%",
          background: "#ef4444",
          color: "white",
          border: "none",
          padding: "14px",
          borderRadius: "10px",
          marginTop: "10px",
        }}
      >
        Close
      </button>
    </div>
  </div>
)}
<h3>💳 Payment Method</h3>

<div
  style={{
    background: "#fff",
    padding: "15px",
    borderRadius: "12px",
    border: "1px solid #ddd",
    marginBottom: "20px",
  }}
>
  <label>
    <input
      type="radio"
      checked={paymentMethod === "COD"}
      onChange={() =>
        setPaymentMethod("COD")
      }
    />
    Cash On Delivery
  </label>

  <br />
  <br />

  <label>
    <input
      type="radio"
      checked={paymentMethod === "ONLINE"}
      onChange={() =>
        setPaymentMethod("ONLINE")
      }
    />
    Pay Online
  </label>
</div>
   <button
  onClick={() => {
    if (paymentMethod === "ONLINE") {
      handleOnlinePayment();
    } else {
      placeOrder();
    }
  }}
  style={{
    width: "100%",
    background:
      "linear-gradient(135deg,#22c55e,#16a34a)",
    color: "white",
    border: "none",
    height: "56px",
fontSize: "20px",
    borderRadius: "12px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "20px",

    
  }}
>
  Place Order
</button>
    </div>
  </div>
);}

export default Checkout;