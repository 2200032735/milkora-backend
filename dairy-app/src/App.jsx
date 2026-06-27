import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import Admin from "./pages/Admin";
import Checkout from "./pages/Checkout";
import AdminOrders from "./pages/AdminOrders";
import MyOrders from "./pages/MyOrders";
import OrderSuccess from "./pages/OrderSuccess";
import AdminProducts from "./pages/AdminProducts";
import Footer from "./components/Footer";
import AdminDashboard from "./pages/AdminDashboard";
import Profile from "./pages/Profile";
import Wishlist from "./pages/Wishlist";
import Addresses from "./pages/Addresses";
import DeliveryDashboard from "./pages/DeliveryDashboard";
import Notifications from "./pages/Notifications";
import Subscriptions from "./pages/Subscriptions";
import MySubscriptions from "./pages/MySubscriptions";
import AdminRoute from "./components/AdminRoute";
import PhoneLogin from "./pages/PhoneLogin";
import ForgotPassword from "./pages/ForgotPassword";
import Categories from "./pages/Categories";
import Fruits from "./pages/Fruits";
import AllProducts from "./pages/AllProducts";
import OrderDetails from "./pages/OrderDetails";
import Dairy from "./pages/Dairy";
import Beverages from "./pages/Beverages";
import ComingSoon from "./pages/ComingSoon";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Authentication */}
        <Route path="/" element={<Login />} />
        <Route
  path="/phone-login"
  element={<PhoneLogin />}
/>
        <Route path="/signup" element={<Signup />} />
        <Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>
<Route
  path="/order/:id"
  element={<OrderDetails />}
/>
<Route path="/coming-soon" element={<ComingSoon />} />
<Route path="/dairy" element={<Dairy />} />
        {/* User Pages */}
     <Route
  path="/home"
  element={<Home />}
/>
        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />
        <Route path="/cart" element={<Cart />} />
        <Route
  path="/categories"
  element={<Categories />}
/>
<Route
  path="/fruits"
  element={<Fruits />}
/>
<Route path="/beverages" element={<Beverages />} />
<Route
  path="/all-products"
  element={<AllProducts />}
/>
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/myorders" element={<MyOrders />} />
        <Route path="/success" element={<OrderSuccess />} />

        {/* Admin Pages */}
       <Route
  path="/admin"
  element={
    <AdminRoute>
      <Admin />
    </AdminRoute>
  }
/>

<Route
  path="/admin-products"
  element={
    <AdminRoute>
      <AdminProducts />
    </AdminRoute>
  }
/>

<Route
  path="/admin-orders"
  element={
    <AdminRoute>
      <AdminOrders />
    </AdminRoute>
  }
/>

<Route
  path="/admin-dashboard"
  element={
    <AdminRoute>
      <AdminDashboard />
    </AdminRoute>
  }
/>
        <Route
  path="/notifications"
  element={<Notifications />}
/>

<Route
  path="/profile"
  element={<Profile />}
/>
<Route path="/wishlist" element={<Wishlist />} />
<Route path="/addresses" element={<Addresses />} />
<Route
  path="/delivery-dashboard"
  element={<DeliveryDashboard />}
/>
<Route
  path="/subscriptions"
  element={<Subscriptions />}
/>
<Route
  path="/my-subscriptions"
  element={<MySubscriptions />}
/>
      </Routes>

    </BrowserRouter>
  );
}

export default App;
