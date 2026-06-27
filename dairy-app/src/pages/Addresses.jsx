import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  where,
} from "firebase/firestore";
import { db, auth } from "../firebase";

export default function Addresses() {
  const [addresses, setAddresses] = useState([]);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    type: "Home",
  });

  const loadAddresses = async () => {
    const q = query(
      collection(db, "addresses"),
      where("userId", "==", auth.currentUser.uid)
    );

    const snapshot = await getDocs(q);

    setAddresses(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  const saveAddress = async () => {
    await addDoc(collection(db, "addresses"), {
      ...form,
      userId: auth.currentUser.uid,
      createdAt: new Date(),
    });

    setForm({
      name: "",
      phone: "",
      address: "",
      city: "",
      pincode: "",
      type: "Home",
    });

    loadAddresses();
  };

  const deleteAddress = async (id) => {
    await deleteDoc(doc(db, "addresses", id));
    loadAddresses();
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">
        Saved Addresses
      </h2>

      <div className="space-y-2 mb-5">
        <input
          placeholder="Name"
          className="border p-2 w-full"
          value={form.name}
          onChange={(e) =>
            setForm({ ...form, name: e.target.value })
          }
        />

        <input
          placeholder="Phone"
          className="border p-2 w-full"
          value={form.phone}
          onChange={(e) =>
            setForm({ ...form, phone: e.target.value })
          }
        />

        <textarea
          placeholder="Address"
          className="border p-2 w-full"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <input
          placeholder="City"
          className="border p-2 w-full"
          value={form.city}
          onChange={(e) =>
            setForm({ ...form, city: e.target.value })
          }
        />

        <input
          placeholder="Pincode"
          className="border p-2 w-full"
          value={form.pincode}
          onChange={(e) =>
            setForm({ ...form, pincode: e.target.value })
          }
        />

        <select
          className="border p-2 w-full"
          value={form.type}
          onChange={(e) =>
            setForm({ ...form, type: e.target.value })
          }
        >
          <option>Home</option>
          <option>Work</option>
          <option>Other</option>
        </select>

        <button
          onClick={saveAddress}
          className="bg-green-600 text-white p-2 rounded w-full"
        >
          Save Address
        </button>
      </div>

      {addresses.map((item) => (
        <div
          key={item.id}
          className="border p-3 rounded mb-3"
        >
          <h3 className="font-bold">{item.type}</h3>

          <p>{item.name}</p>
          <p>{item.phone}</p>
          <p>{item.address}</p>
          <p>{item.city}</p>
          <p>{item.pincode}</p>

          <button
            onClick={() => deleteAddress(item.id)}
            className="bg-red-500 text-white px-3 py-1 rounded mt-2"
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}