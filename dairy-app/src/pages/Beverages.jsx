import { useEffect, useState, useContext } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { CartContext } from "../context/CartContext";
import BottomNav from "../components/BottomNav";
import { useNavigate } from "react-router-dom";

function Beverages() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
useState("Soft Drinks");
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
    console.log("All Products:", data);

const beverageProducts = data.filter((item) =>
  [
    "Soft Drinks",
    "Juices",
    
    
  ].includes(item.category)
);

console.log("Beverage Products:", beverageProducts);

setProducts(beverageProducts);

  
  };
 const categories = [
  "Soft Drinks",
  "Juices",
  
 
];

 return (
  <>
    <div
      style={{
        padding: "20px",
        paddingBottom: "90px",
      }}
    >
     <h1>Beverages</h1>
    
      <input
  type="text"
  placeholder="Search beverages..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  style={{
    width: "100%",
    padding: "5px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    marginBottom: "15px",
    fontSize: "14px",
  }}
/>

      <div
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        {/* Left Menu */}
        <div
          style={{
            width: "85px",
          }}
        >
          {categories.map((cat) => (
            <div
              key={cat}
              onClick={() =>
                setSelectedCategory(cat)
              }
              style={{
                padding: "10px 6px",
                fontSize: "12px",
textAlign: "center",
                marginBottom: "10px",
                borderRadius: "10px",
                cursor: "pointer",
                background:
                  selectedCategory === cat
                    ? "#22c55e"
                    : "#fff",
                color:
                  selectedCategory === cat
                    ? "white"
                    : "black",
                fontWeight: "600",
                border: "1px solid #eee",
              }}
            >
              {cat}
            </div>
          ))}
        </div>

        {/* Products Grid */}
        <div
          style={{
            flex: 1,
            display: "grid",
          gridTemplateColumns:
"repeat(2,minmax(0,1fr))",
            gap: "8px",
          }}
        >
          {products
          .filter(
  (product) =>
    product.category === selectedCategory &&
   (product.name || "")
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
    cursor: "pointer",
                  border: "1px solid #eee",
                  borderRadius: "12px",
                  padding: "6px",
                  background: "#fff",
                  position: "relative",
                }}
              >
                <div
  style={{
    position: "absolute",
    top: "8px",
    left: "8px",
    background: "#2563eb",
    color: "white",
    padding: "4px 8px",
    borderRadius: "6px",
    fontSize: "12px",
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
    height: "90px",
    objectFit: "contain",
    background: "#f8fafc",
    borderRadius: "10px",
    padding: "5px",
  }}
/>
                <p
  style={{
    color: "#f59e0b",
    fontSize: "12px",
    fontWeight: "600",
    fontSize: "11px",
  }}
>
  ⏱ 10 MINS
</p>

   <p
  style={{
    fontSize: "12px",
    fontWeight: "600",
    margin: "6px 0",
    minHeight: "32px",
    overflow: "hidden",
  }}
>
  {product.name}
</p>

                <p
  style={{
    color: "#666",
    fontSize: "12px",
    margin: 0,
  }}
>
 {product.quantity}
</p>

              <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "8px",
  }}
>
  <div>
    <span
      style={{
        textDecoration: "line-through",
        color: "#888",
        fontSize: "11px",
      }}
    >
      ₹{Math.round(product.price * 1.2)}
    </span>

    <div
      style={{
        fontWeight: "bold",
        fontSize: "16px",
      }}
    >
      ₹{product.price}
    </div>
  </div>

  <button
    onClick={(e) => {
      e.stopPropagation();
      addToCart(product);
    }}
    style={{
      width: "65px",
      height: "36px",
      border: "2px solid #22c55e",
      background: "#fff",
      color: "#22c55e",
      borderRadius: "10px",
      fontWeight: "700",
      cursor: "pointer",
    }}
  >
    ADD
  </button>
</div>      </div>
            ))}
        </div>
      </div>
    </div>

    <BottomNav />
  </>
);}
export default Beverages;