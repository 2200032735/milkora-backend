import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Marketplace from "./pages/Marketplace";
import Community from "./pages/Community";
import Collection from "./pages/Collection";
import ProductDetails from "./pages/ProductDetails";
import PostDetails from "./pages/PostDetails";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Marketplace />} />
        <Route path="/community" element={<Community />} />
        <Route path="/collection" element={<Collection />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/post/:id" element={<PostDetails />} />
      </Routes>
    </>
  );
}

export default App;