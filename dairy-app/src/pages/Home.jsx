import { useEffect, useState, useContext } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import milkImage from "../assets/milk.jpg";
import paneerImage from "../assets/paneer.png";
import cheeseImage from "../assets/cheese.png";
import butterImage from "../assets/butter.png";
import curdImage from "../assets/curd.png";
import yogurtImage from "../assets/yogurt.png";
import gheeImage from "../assets/ghee.png";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
 const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);

      const querySnapshot = await getDocs(
        collection(db, "products")
      );

      const productList = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      console.log(productList);
      console.log(JSON.stringify(productList[0], null, 2));

      setProducts(productList);
      console.log("Products loaded");
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <>
      <Navbar
  search={search}
  setSearch={setSearch}
/>




   

        <div
          style={{
            padding: "30px",
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit,minmax(280px,1fr))",
            gap: "20px",
          }}
        >
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              style={{
                height: "350px",
                borderRadius: "15px",
                background: "#e5e7eb",
                animation: "pulse 1.5s infinite",
              }}
            />
          ))}
        </div>
      </>
    );
  }

  return (
  <>
    <Navbar
      search={search}
      setSearch={setSearch}
    />

     
{/* Hero Section */}
<div
  style={{
    background: "linear-gradient(135deg,#16a34a,#22c55e)",
    padding: "20px",
    borderRadius: "20px",
    margin: "20px",
    color: "white",
    textAlign: "center",
    boxShadow: "0 8px 25px rgba(34,197,94,0.25)",
  }}
>
  <h1
    style={{
      fontSize: "18px",
      marginBottom: "10px",
    }}
  >
    Fresh Dairy Delivered In 10 Minutes
  </h1>

  <p
    style={{
      fontSize: "13px",
      marginBottom: "15px",
    }}
  >
    Milk • Paneer • Cheese • Butter • Curd
  </p>

  <div
    style={{
      display: "flex",
      justifyContent: "center",
      gap: "10px",
    }}
  >
    <button
      onClick={() => navigate("/subscriptions")}
      style={{
        background: "white",
        color: "#16a34a",
        border: "none",
        width: "115px",
        height: "45px",
        borderRadius: "10px",
        fontWeight: "600",
        fontSize: "13px",
        cursor: "pointer",
      }}
    >
      ⭐Subscription Plans
    </button>

    <button
      onClick={() => navigate("/my-subscriptions")}
      style={{
        background: "white",
        color: "#16a34a",
        border: "none",
        width: "115px",
        height: "45px",
        borderRadius: "10px",
        fontWeight: "600",
        fontSize: "13px",
        cursor: "pointer",
      }}
    >
      ⭐ My Plans
    </button>
  </div>
</div>

{/* Categories */}
<div
  style={{
    display: "flex",
    overflowX: "auto",
    gap: "18px",
    padding: "0 15px",
    marginBottom: "20px",
  }}
>
  {[
  { name: "All", img: null },
  { name: "Milk", img: milkImage },
  { name: "Paneer", img: paneerImage },
  { name: "Cheese", img: cheeseImage },
  { name: "Butter", img: butterImage },
  { name: "Curd", img: curdImage },
].map((item) => (
    <div
      key={item.name}
      style={{
        textAlign: "center",
        minWidth: "70px",
      }}
    >
      <div
        style={{
          width: "50px",
          height: "50px",
          borderRadius: "50%",
          background:
            item.name === "All"
              ? "#22c55e"
              : "#f3f4f6",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "auto",
        }}
      >
        {item.name === "All" ? (
          <span
            style={{
              color: "white",
              fontWeight: "bold",
              fontSize: "14px",
            }}
          >
            All
          </span>
        ) : (
          <img
            src={item.img}
            alt={item.name}
            style={{
              width: "28px",
              height: "28px",
            }}
          />
        )}
      </div>

      <p
        style={{
          fontSize: "11px",
          marginTop: "5px",
          fontWeight: "500",
        }}
      >
        {item.name}
      </p>
    </div>
  ))}
</div>



      {/* Products Section */}
      <div
        style={{
          padding: "20px",
          paddingBottom: "90px",
        }}
      >
       
<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
  }}
>
 <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  }}
>
  <h2>Featured Products</h2>

</div>

 <span
  onClick={() =>
    navigate("/all-products")
  }
  style={{
    color: "#22c55e",
    fontWeight: "600",
    cursor: "pointer",
  }}
>
  See all
</span>
</div>



       <div
  style={{
    display: "flex",
    overflowX: "auto",
    gap: "12px",
    paddingBottom: "10px",
  }}
>
  {products
  .filter((product) =>
  (product.name || "")
    .toLowerCase()
    .includes(search.toLowerCase())
)
  .slice(0, 8)
  .map((product) => (
    <div
  key={product.id}
  onClick={() =>
    navigate(`/product/${product.id}`)
  }
  style={{
        minWidth: "90px",
        border: "1px solid #eee",
        borderRadius: "10px",
        padding: "10px",
        background: "#fff",
        position: "relative",
        cursor: "pointer",
      }}
    >
    <img
  src={product.image}
  alt={product.name}
  style={{
    width: "100%",
    height: "65px",
    objectFit: "contain",
  }}
/>

   <p
  style={{
    fontSize: "11px",
    fontWeight: "600",
    marginTop: "5px",
    height: "32px",
    overflow: "hidden",
    lineHeight: "16px",
  }}
>
  {product.name}
</p>

<p
  style={{
    fontSize: "10px",
    color: "#666",
    margin: "2px 0",
  }}
>
  {product.quantity}
</p>


     <h4
  style={{
    marginTop: "5px",
    marginBottom: "8px",
    fontSize: "22px",
    fontWeight: "bold",
  }}
>
  ₹{product.price}
</h4>

      <button
       onClick={(e) => {
  e.stopPropagation();

 addToCart({
  ...product,
  image: product.image,
});
}}
        style={{
          position: "absolute",
          bottom: "10px",
          right: "10px",
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          border: "none",
          background: "#22c55e",
          color: "white",
        }}
      >
        +
      </button>
    </div>
  ))}
</div>
      </div>
      <BottomNav />

    
    </>
  );
}

export default Home;