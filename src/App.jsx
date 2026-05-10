import { Routes, Route } from "react-router-dom";
import { useState } from "react"; // NEW
import "./customer-side/styles/global.css";

import Navbar from "./customer-side/components/Navbar";
import HeroSection from "./customer-side/components/HeroSection";
import ProductSection from "./customer-side/components/ProductSection";
import CategoriesSection from "./customer-side/components/CategoriesSection";
import ReviewsSection from "./customer-side/components/ReviewsSection";
import Footer from "./customer-side/components/Footer";
import CategoryPage from "./customer-side/pages/CategoryPage";
import AdminRoutes from "./admin-side/AdminRoutes";
import AllProductsPage from "./customer-side/pages/AllProductsPage";
import ProductDetailPage from "./customer-side/pages/ProductDetailPage";
import WishlistPage from "./customer-side/pages/WishlishPage"; // NEW
import CartPage from "./customer-side/pages/CartPage"; // NEW

import "./customer-side/styles/Navbar.css";
import "./customer-side/styles/HeroSection.css";
import "./customer-side/styles/ProductSection.css";
import "./customer-side/styles/CategoriesSection.css";
import "./customer-side/styles/ReviewsSection.css";
import "./customer-side/styles/Footer.css";

function HomePage({ liked, toggleLike }) {
  // NEW - added liked and toggleLike
  return (
    <div>
      <HeroSection />
      <ProductSection liked={liked} toggleLike={toggleLike} />{" "}
      {/* NEW - passing liked and toggleLike */}
      <CategoriesSection />
      <ReviewsSection />
    </div>
  );
}

function App() {
  const [liked, setLiked] = useState([]); // NEW
  const [cart, setCart] = useState([]); // NEW

  function toggleLike(product) {
    // NEW
    const exists = liked.find((p) => p.id === product.id);
    if (exists) {
      setLiked(liked.filter((p) => p.id !== product.id));
    } else {
      setLiked([...liked, product]);
    }
  }

  function addToCart(product) {
    // NEW
    const exists = cart.find((p) => p.id === product.id);
    if (exists) {
      setCart(
        cart.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p,
        ),
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function removeFromCart(id) {
    // NEW
    setCart(cart.filter((p) => p.id !== id));
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <Navbar liked={liked} cart={cart} />
            <HomePage liked={liked} toggleLike={toggleLike} />
            <Footer />
          </>
        }
      />

      <Route
        path="/category/:categoryName"
        element={
          <>
            <Navbar liked={liked} cart={cart} />
            <CategoryPage liked={liked} toggleLike={toggleLike} />
            <Footer />
          </>
        }
      />

      <Route
        path="/all-products"
        element={
          <>
            <Navbar liked={liked} cart={cart} />
            <AllProductsPage liked={liked} toggleLike={toggleLike} />
            <Footer />
          </>
        }
      />

      <Route
        path="/product/:productId"
        element={
          <>
            <Navbar liked={liked} cart={cart} />
            <ProductDetailPage
              liked={liked}
              toggleLike={toggleLike}
              addToCart={addToCart}
            />
            <Footer />
          </>
        }
      />

      <Route
        path="/wishlist"
        element={
          <>
            <Navbar liked={liked} cart={cart} />
            <WishlistPage liked={liked} toggleLike={toggleLike} />
            <Footer />
          </>
        }
      />

      <Route
        path="/cart"
        element={
          <>
            <Navbar liked={liked} cart={cart} />
            <CartPage cart={cart} removeFromCart={removeFromCart} />
            <Footer />
          </>
        }
      />

      <Route path="/admin/*" element={<AdminRoutes />} />
    </Routes>
  );
}

export default App;
