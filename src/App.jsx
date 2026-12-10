
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import AllBestSellers from "./pages/AllBestSellers";
import NewArrivalsPage from "./pages/NewArrivals";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ResetPassword from "./pages/ResetPassword";
import Account from "./pages/Account";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Wishlist from "./pages/Wishlist";
import Layout from "./components/Layout";
import CategoryPage from "./pages/CategoryPage";
import { CartProvider } from "./context/CartContext";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
      <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/handbags" element={<CategoryPage category="Handbags" />} />
            <Route path="/wallets" element={<CategoryPage category="Wallets" />} />

            <Route path="/sling-bags" element={<CategoryPage category="Sling Bags" />} />
            <Route path="/tote-large-bags" element={<CategoryPage category="Tote & Large Bags" />} />
            <Route path="/clutch-wallets" element={<CategoryPage category="Clutch & Wallets" />} />
            <Route path="/satchel-bags" element={<CategoryPage category="Satchel Bags" />} />
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/best-sellers" element={<AllBestSellers />} />
            <Route path="/new-arrivals" element={<NewArrivalsPage />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/account" element={<Account />} />
          </Route>

          {/* Pages without Navbar and Footer */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
