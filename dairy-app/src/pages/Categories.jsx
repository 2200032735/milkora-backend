import { useNavigate } from "react-router-dom";
import BottomNav from "../components/BottomNav";
import fruitsImg from "../assets/categories/Fruits and Vegatables.png";
import icecreamImg from "../assets/categories/icecream.png";
import beveragesImg from "../assets/categories/Beverages.png";
import dairyImg from "../assets/categories/Dairy.png";


function Categories() {
    
  const navigate = useNavigate();

const categories = [
  {
    name: "Dairy",
    image: dairyImg,
    path: "/dairy",
  },
  {
    name: "Fruits & Vegetables",
    image: fruitsImg,
    path: "/fruits",
  },
  {
  name: "Ice Creams",
  image: icecreamImg,
  path: "/coming-soon",
},
  {
  name: "Beverages",
    image: beveragesImg,
    path: "/beverages",
 },
];
  return (
    <>
      <div
        style={{
          padding: "20px",
          paddingBottom: "90px",
        }}
      >
        <h2>Categories</h2>

       <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(2,1fr)",
    gap: "15px",
    marginTop: "20px",
  }}
>
  {categories.map((item) => (
    <div
      key={item.name}
      onClick={() => navigate(item.path)}
      style={{
        background: "#fff",
        borderRadius: "18px",
        padding: "15px",
        textAlign: "center",
        boxShadow:
          "0 3px 12px rgba(0,0,0,0.08)",
        cursor: "pointer",
      }}
    >
      <img
        src={item.image}
        alt={item.name}
        style={{
          width: "80px",
          height: "80px",
          objectFit: "contain",
          marginBottom: "10px",
        }}
      />

      <h3
        style={{
          fontSize: "14px",
          margin: 0,
        }}
      >
        {item.name}
      </h3>
    </div>
  ))}
</div>
      </div>

      <BottomNav />
    </>
  );
}

export default Categories;