import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./frontend/user/Navbar.jsx";
import Footer from "./frontend/component/Footer.jsx";
import ScrollToTop from "./frontend/component/ScrollToTop.jsx";

import Auth from "./frontend/user/Login.jsx";
import Account from "./frontend/user/Account.jsx";
import Home from "./frontend/FD/Home.jsx";
import Products from "./frontend/FD/Products.jsx";
import AboutUs from "./frontend/FD/AboutUs.jsx";
import ProductDetail from "./frontend/FD/ProductDetail.jsx";
import Cart from "./frontend/FD/Cart.jsx";
import Invoice from "./frontend/FD/Invoice.jsx";

export default function App() {
  return (
    <div>
      <ScrollToTop />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/invoice" element={<Invoice />} />
        <Route path="/contact" element={null} />

        <Route path="/account/*" element={<Account />} />
        <Route path="/profile" element={<Navigate to="/account/profile" replace />} />
        <Route path="/orders" element={<Navigate to="/account/orders" replace />} />

        <Route path="/login" element={<Auth key="login" initialMode="login" />} />
        <Route path="/register" element={<Auth key="register" initialMode="register" />} />
      </Routes>

      <Footer />
    </div>
  );
}