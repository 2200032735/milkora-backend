import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";

import Footer from "../components/Footer";
import { CartContext } from "../context/CartContext";
import milkImage from "../assets/milk.jpg";
import paneerImage from "../assets/paneer.png";
import cheeseImage from "../assets/cheese.png";
import butterImage from "../assets/butter.png";
import curdImage from "../assets/curd.png";
import yogurtImage from "../assets/yogurt.png";
import gheeImage from "../assets/ghee.png";

function ProductDetails() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchProduct();
  }, []);

 const fetchProduct = async () => {
  const docRef = doc(db, "products", id);

  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    const data = {
      id: docSnap.id,
      ...docSnap.data(),
    };

    console.log("PRODUCT DETAILS:", data);

    setProduct(data);
  }
};
  

  if (!product) {
    return (
      <div style={{ textAlign: "center", padding: "50px" }}>
        Loading...
      </div>
    );
  }

  return (
    <>

      <div
        style={{
          maxWidth: "1200px",
          margin: "30px auto",
          padding: "20px",
        }}
      >
        <div
  style={{
    display: "block",
            background: "#fff",
            padding: "0",
            borderRadius: "20px",
            boxShadow:
              "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >
        

<img
  src={product.image}
  alt={product.name}
  style={{
    width: "100%",
    height: "260px",
    objectFit: "contain",
    display: "block",
    margin: "0 auto",
  }}
/>
<div
  style={{
    marginTop: "20px",
  }}
>
       <h2
  style={{
    fontSize: "22px",
    marginBottom: "2px",
  }}
>
  {product.name}
</h2>

<p
  style={{
    color: "#666",
    fontSize: "14px",
    marginTop: "5px",
    marginBottom: "15px",
  }}
>
  {product.quantity}
</p>

        <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginTop: "15px",
    marginBottom: "20px",
  }}
>
  <span
    style={{
      textDecoration: "line-through",
      color: "#888",
      fontSize: "24px",
    }}
  >
    ₹{Math.round(product.price * 1.2)}
  </span>

  <span
    style={{
      color: "#22c55e",
      fontSize: "22px",
      fontWeight: "bold",
    }}
  >
    ₹{product.price}
  </span>

  <span
    style={{
      background: "#2563eb",
      color: "white",
      padding: "5px 10px",
      borderRadius: "6px",
      fontSize: "13px",
      fontWeight: "bold",
    }}
  >
    20% OFF
  </span>
</div>
  

            <p
  style={{
    color: "#666",
    marginTop: "5px",
fontSize: "13px",
  }}
>
  {product.description ||
    "Fresh product delivered to your doorstep."}
</p>

<div
  style={{
    marginTop: "10px",
  }}
>
<h3
  style={{
    fontSize: "16px",
    marginTop: "10px",
    marginBottom: "5px",
  }}
>
  Why shop from Milkora?
</h3>

<p style={{ margin: "4px 0" }}>⚡ Delivery in 10 Minutes</p>
<p style={{ margin: "4px 0" }}>💰 Best Prices & Offers</p>
<p style={{ margin: "4px 0" }}>🥛 Fresh Quality Products</p>
<p style={{ margin: "4px 0" }}>🏠 Doorstep Delivery</p>
</div>
            <button
  onClick={() =>
  addToCart({
  ...product,
  image: product.image,
})
}
  style={{
    width: "100%",
    height: "48px",
    background: "#22c55e",
    color: "#fff",
    border: "none",
    borderRadius: "12px",
    fontSize: "15px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "20px",
    boxShadow: "0 4px 12px rgba(34,197,94,0.3)",
  }}
>
  ADD TO CART
</button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ProductDetails;