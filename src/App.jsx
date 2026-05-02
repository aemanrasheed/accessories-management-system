import { Routes, Route } from 'react-router-dom'
import "./customer-side/styles/global.css";

import Navbar from "./customer-side/components/Navbar";
import HeroSection from "./customer-side/components/HeroSection";
import ProductSection from "./customer-side/components/ProductSection";
import CategoriesSection from "./customer-side/components/CategoriesSection";
import ReviewsSection from "./customer-side/components/ReviewsSection";
import Footer from "./customer-side/components/Footer";
import CategoryPage from './customer-side/pages/CategoryPage';
import AdminRoutes from "./admin-side/AdminRoutes";

import "./customer-side/styles/Navbar.css";
import "./customer-side/styles/HeroSection.css";
import "./customer-side/styles/ProductSection.css";
import "./customer-side/styles/CategoriesSection.css";
import "./customer-side/styles/ReviewsSection.css";
import "./customer-side/styles/Footer.css";

function HomePage() {
  return (
    <div>
      <HeroSection />
      <ProductSection />
      <CategoriesSection />
      <ReviewsSection />
    </div>
  )
}

function App() {
  return (
      <Routes>
        <Route path="/" element={
          <>
            <Navbar />
            <HomePage />
            <Footer />
          </>
        } />
        <Route path="/category/:categoryName" element={
          <>
            <Navbar />
            <CategoryPage />
            <Footer />
          </>
        } />
        <Route path="/admin/*" element={<AdminRoutes />} />
      </Routes>
  )
}

export default App
