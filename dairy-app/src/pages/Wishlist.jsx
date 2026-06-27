import { useEffect, useState, useContext } from "react";
import { auth, db } from "../firebase";
import {
  collection,
  getDocs,
  query,
  where,
  deleteDoc,
  doc,
} from "firebase/firestore";

import Navbar from "../components/Navbar";
import BottomNav from "../components/BottomNav";
import { CartContext } from "../context/CartContext";

function Wishlist() {
  const [wishlist, setWishlist] = useState([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    const q = query(
      collection(db, "wishlist"),
      where(
        "userEmail",
        "==",
        auth.currentUser?.email
      )
    );

    const snapshot = await getDocs(q);

    const items = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setWishlist(items);
  };

  const removeWishlist = async (id) => {
    await deleteDoc(
      doc(db, "wishlist", id)
    );

    fetchWishlist();
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "20px",
          paddingBottom: "100px",
        }}
      >
        <h1>❤️ My Wishlist</h1>

        {wishlist.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              padding: "20px",
              marginBottom: "20px",
              borderRadius: "15px",
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{
                width: "120px",
                height: "120px",
                objectFit: "cover",
                borderRadius: "12px",
              }}
            />

            <h3>{item.name}</h3>

            <p>₹{item.price}</p>

            <button
              onClick={() =>
                addToCart(item)
              }
            >
              Add To Cart
            </button>

            <button
              onClick={() =>
                removeWishlist(item.id)
              }
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <BottomNav />
    </>
  );
}

export default Wishlist;