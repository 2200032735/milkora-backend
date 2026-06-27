import { useEffect, useState, useContext } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import milkImage from "../assets/milk.jpg";
import paneerImage from "../assets/paneer.png";
import cheeseImage from "../assets/cheese.png";
import butterImage from "../assets/butter.png";
import curdImage from "../assets/curd.png";
import yogurtImage from "../assets/yogurt.png";
import gheeImage from "../assets/ghee.png";

function AllProducts() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const snapshot = await getDocs(
      collection(db, "products")
    );

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setProducts(data);
  };

  return (
    <>
      <div
        style={{
          padding: "20px",
          paddingBottom: "90px",
        }}
      >
        <h1>All Products</h1>
        <input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    marginBottom: "15px",
    fontSize: "14px",
  }}
/>

        <div
          style={{
           display: "grid",
gridTemplateColumns: "repeat(3,minmax(0,1fr))",
gap: "8px",
          }}
        >
          {products
  .filter((product) =>
    product.name
      .toLowerCase()
      .includes(search.toLowerCase())
  )
  .map((product) => (
            <div
              key={product.id}
              onClick={() =>
                navigate(`/product/${product.id}`)
              }
             style={{
  border: "1px solid #e5e7eb",
  borderRadius: "10px",
  padding: "6px",
height: "220px",
display: "flex",
flexDirection: "column",
justifyContent: "space-between",
  background: "#fff",
  cursor: "pointer",
  position: "relative",
}}
            >
                <div
  style={{
    position: "absolute",
    top: "6px",
    left: "6px",
    background: "#2563eb",
    color: "white",
    padding: "2px 6px",
    borderRadius: "4px",
    fontSize: "10px",
    fontWeight: "bold",
  }}
>
  20% OFF
</div>
              <img
 src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
height: "70px",
objectFit: "contain",
display: "block",
margin: "0 auto",
                  borderRadius: "10px",
                }}
              />

             <p
  style={{
    fontWeight: "600",
    marginTop: "5px",
    fontSize: "11px",
    lineHeight: "14px",
    height: "28px",
    overflow: "hidden",
  }}
>
  {product.name}
</p>

              <p
                style={{
                  color: "#666",
                  fontSize: "11px",
                }}
              >
                {product.quantity}
              </p>

              <div>
  <span
    style={{
      textDecoration: "line-through",
      color: "#888",
      fontSize: "12px",
      marginRight: "5px",
    }}
  >
    ₹{Math.round(product.price * 1.2)}
  </span>

  <span
    style={{
      fontWeight: "bold",
      fontSize: "16px",
    }}
  >
    ₹{product.price}
  </span>
</div>

             <button
 onClick={(e) => {
  e.stopPropagation();

  addToCart({
  ...product,
  image: product.image,
});
}}
  style={{
    width: "100%",
height: "32px",
    border: "1px solid #22c55e",
    background: "white",
    color: "#22c55e",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    marginTop: "8px",
  }}
>
  ADD
</button>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
    </>
  );
}

export default AllProducts;