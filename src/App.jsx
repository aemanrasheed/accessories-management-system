import Navbar from "./admin-side/components/Navbar";
import HeroSection from "./admin-side/components/HeroSection";
import ProductSection from "./admin-side/components/ProductSection";
import CategoriesSection from "./admin-side/components/CategoriesSection";
import ReviewsSection from "./admin-side/components/ReviewsSection";
import Footer from "./admin-side/components/Footer";

import "./admin-side/styles/Navbar.css";
import "./admin-side/styles/HeroSection.css";
import "./admin-side/styles/ProductSection.css";
import "./admin-side/styles/CategoriesSection.css";
import "./admin-side/styles/ReviewsSection.css";
import "./admin-side/styles/Footer.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminRoutes from "./admin-side/AdminRoutes";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Customer side */}
        <Route path="/" element={
          <>
            <Navbar />
            <HeroSection />
            <ProductSection />
            <CategoriesSection />
            <ReviewsSection />
            <Footer />
          </>
        } />

        {/* Admin side */}
        <Route path="/admin/*" element={<AdminRoutes />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;