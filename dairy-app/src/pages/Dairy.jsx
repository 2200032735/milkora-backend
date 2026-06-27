import { useEffect, useState, useContext } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";

function Dairy() {
  const [products, setProducts] = useState([]);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const snapshot = await getDocs(collection(db, "products"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

   const dairyProducts = data.filter((item) => {
  const name = item.name.toLowerCase();

  return (
    name === "amul milk" ||
    name === "milk" ||
    name === "cheese" ||
    name === "paneer" ||
    name === "butter" ||
    name === "curd" ||
    name === "ghee"
  );
});

    setProducts(dairyProducts);
  };

  return (
    <>
      <div style={{ padding: "20px", paddingBottom: "90px" }}>
        <h1>Dairy Products</h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,minmax(0,1fr))",
            gap: "10px",
          }}
        >
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => navigate(`/product/${product.id}`)}
              style={{
                border: "1px solid #ddd",
                borderRadius: "12px",
                padding: "10px",
                background: "#fff",
                cursor: "pointer",
              }}
            >
              <img
                src={product.image}
                alt={product.name}
                style={{
                  width: "100%",
                  height: "80px",
                  objectFit: "contain",
                }}
              />

              <h4 style={{ fontSize: "13px" }}>
                {product.name}
              </h4>

              <p>{product.quantity}</p>

              <h3>₹{product.price}</h3>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                style={{
                  width: "100%",
                  background: "#22c55e",
                  color: "#fff",
                  border: "none",
                  padding: "8px",
                  borderRadius: "8px",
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

export default Dairy;