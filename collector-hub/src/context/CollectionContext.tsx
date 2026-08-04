import { createContext, useContext, useState } from "react";

const CollectionContext = createContext<any>(null);

export const CollectionProvider = ({ children }: any) => {

  // Collections
  const [owned, setOwned] = useState<any[]>(
    JSON.parse(localStorage.getItem("owned") || "[]")
  );

  const [wishlist, setWishlist] = useState<any[]>(
    JSON.parse(localStorage.getItem("wishlist") || "[]")
  );

  const [selling, setSelling] = useState<any[]>(
    JSON.parse(localStorage.getItem("selling") || "[]")
  );

  // -----------------------------
  // Add to Owned
  // -----------------------------
  const addToCollection = (item: any) => {
    if (owned.find((i) => i.id === item.id)) {
      alert("Item already exists in Collection");
      return;
    }

    const updated = [...owned, item];
    setOwned(updated);
    localStorage.setItem("owned", JSON.stringify(updated));
  };

  // -----------------------------
  // Add to Wishlist
  // -----------------------------
  const addToWishlist = (item: any) => {
    if (wishlist.find((i) => i.id === item.id)) {
      alert("Item already exists in Wishlist");
      return;
    }

    const updated = [...wishlist, item];
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  // -----------------------------
  // Remove Functions
  // -----------------------------
  const removeOwned = (id: number) => {
    const updated = owned.filter((item) => item.id !== id);
    setOwned(updated);
    localStorage.setItem("owned", JSON.stringify(updated));
  };

  const removeWishlist = (id: number) => {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  const removeSelling = (id: number) => {
    const updated = selling.filter((item) => item.id !== id);
    setSelling(updated);
    localStorage.setItem("selling", JSON.stringify(updated));
  };

  // -----------------------------
  // Move Item
  // -----------------------------
  const moveItem = (
    item: any,
    from: string,
    to: string
  ) => {

    // Remove from old collection
    if (from === "owned") removeOwned(item.id);
    if (from === "wishlist") removeWishlist(item.id);
    if (from === "selling") removeSelling(item.id);

    // Add to new collection only if not already there
    if (to === "owned") {
      if (!owned.find((i) => i.id === item.id)) {
        const updated = [...owned, item];
        setOwned(updated);
        localStorage.setItem("owned", JSON.stringify(updated));
      }
    }

    if (to === "wishlist") {
      if (!wishlist.find((i) => i.id === item.id)) {
        const updated = [...wishlist, item];
        setWishlist(updated);
        localStorage.setItem("wishlist", JSON.stringify(updated));
      }
    }

    if (to === "selling") {
      if (!selling.find((i) => i.id === item.id)) {
        const updated = [...selling, item];
        setSelling(updated);
        localStorage.setItem("selling", JSON.stringify(updated));
      }
    }
  };

  return (
    <CollectionContext.Provider
      value={{
        owned,
        wishlist,
        selling,
        addToCollection,
        addToWishlist,
        removeOwned,
        removeWishlist,
        removeSelling,
        moveItem,
      }}
    >
      {children}
    </CollectionContext.Provider>
  );
};

export const useCollection = () => useContext(CollectionContext);