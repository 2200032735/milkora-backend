import { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebase";

function AdminProducts() {
  const [products, setProducts] = useState([]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] =
    useState("");
    const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    const snapshot = await getDocs(
      collection(db, "products")
    );

    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setProducts(list);
  };
const addProduct = async () => {
  try {
    if (editId) {
      await updateDoc(
        doc(db, "products", editId),
        {
          name,
          price: Number(price),
          category,
          image,
          description,
        }
      );

      alert("Product Updated");
    } else {
      await addDoc(
        collection(db, "products"),
        {
          name,
          price: Number(price),
          category,
          image,
          description,
        }
      );

      alert("Product Added");
    }

    setName("");
    setPrice("");
    setCategory("");
    setImage("");
    setDescription("");
    setEditId(null);

    fetchProducts();
  } catch (error) {
    console.error(error);
  }
};
const handleEdit = (product) => {
  setEditId(product.id);

  setName(product.name);
  setPrice(product.price);
  setCategory(product.category);
  setImage(product.image);
  setDescription(product.description || "");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};
  const deleteProduct = async (id) => {
    await deleteDoc(doc(db, "products", id));

    fetchProducts();
  };

  return (
    <div style={{ padding: "30px" }}>
        <div
  style={{
    display: "flex",
    gap: "20px",
    marginBottom: "30px",
  }}
>
  <div
    style={{
      background: "#22c55e",
      color: "white",
      padding: "20px",
      borderRadius: "12px",
      minWidth: "200px",
    }}
  >
    <h3>Total Products</h3>
    <h2>{products.length}</h2>
  </div>

  <div
    style={{
      background: "#3b82f6",
      color: "white",
      padding: "20px",
      borderRadius: "12px",
      minWidth: "200px",
    }}
  >
    <h3>Inventory Value</h3>
    <h2>
      ₹
      {products.reduce(
        (sum, p) => sum + p.price,
        0
      )}
    </h2>
  </div>
</div>
   <h1>
  {editId
    ? "✏️ Edit Product"
    : "📦 Admin Product Management"}
</h1>

      <div
        style={{
          display: "grid",
          gap: "10px",
          maxWidth: "500px",
          marginBottom: "30px",
        }}
      >
        <input
          placeholder="Product Name"
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
        />

        <input
          placeholder="Price"
          value={price}
          onChange={(e) =>
            setPrice(e.target.value)
          }
        />

        <input
          placeholder="Category"
          value={category}
          onChange={(e) =>
            setCategory(e.target.value)
          }
        />

        <>
  <input
    placeholder="Image URL"
    value={image}
    onChange={(e) =>
      setImage(e.target.value)
    }
    style={{
      padding: "12px",
      border: "1px solid #ddd",
      borderRadius: "8px",
    }}
  />

  {image && (
    <img
      src={image}
      alt="Preview"
      style={{
        width: "150px",
        height: "150px",
        objectFit: "cover",
        borderRadius: "12px",
        marginTop: "10px",
      }}
    />
  )}
</>

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(e.target.value)
          }
        />

        <button onClick={addProduct}>
         {editId
  ? "Update Product"
  : "Add Product"}
        </button>
      </div>

      {products.map((product) => (
  <div
    key={product.id}
    style={{
      background: "#fff",
      borderRadius: "15px",
      padding: "20px",
      marginBottom: "20px",
      boxShadow:
        "0 4px 12px rgba(0,0,0,0.08)",
      display: "flex",
      alignItems: "center",
      gap: "20px",
    }}
  >
    <img
      src={product.image}
      alt={product.name}
      style={{
        width: "120px",
        height: "120px",
        objectFit: "cover",
        borderRadius: "12px",
      }}
    />

    <div style={{ flex: 1 }}>
      <h3>{product.name}</h3>

      <p>
        <strong>Price:</strong> ₹
        {product.price}
      </p>

      <p>
        <strong>Category:</strong>{" "}
        {product.category}
      </p>
    </div>
<button
  onClick={() =>
    handleEdit(product)
  }
  style={{
        background: "#3b82f6",
        color: "#fff",
        border: "none",
        padding: "10px 15px",
        borderRadius: "8px",
        cursor: "pointer",
        marginRight: "10px",
      }}
    >
      Edit
    </button>

    <button
      onClick={() =>
        deleteProduct(product.id)
      }
      style={{
        background: "#ef4444",
        color: "#fff",
        border: "none",
        padding: "10px 15px",
        borderRadius: "8px",
        cursor: "pointer",
      }}
    >
      Delete
    </button>
  </div>
))}
    </div>
  );
}

export default AdminProducts;