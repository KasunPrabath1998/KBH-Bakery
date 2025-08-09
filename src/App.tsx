import { Routes, Route } from "react-router-dom"; // Import Routes and Route from react-router-dom
import { Header } from "./components/PortfolioWebComponents/Header";
import { HeroSection } from "./components/PortfolioWebComponents/HeroSection";
import { Categories } from "./components/PortfolioWebComponents/Categories";
import { OfferBanner } from "./components/PortfolioWebComponents/OfferBanner";
import { Products } from "./components/PortfolioWebComponents/Products";
import { AboutUs } from "./components/PortfolioWebComponents/AboutUs";
import { FeaturedTreats } from "./components/PortfolioWebComponents/FeaturedTreats";
import { Footer } from "./components/PortfolioWebComponents/Footer";
import LoginPage from "./components/inventory-components/pages/LoginPage"; 
import Home from "./components/inventory-components/components/Navigation";

export const App = () => {
  return (
    <div className="font-sans">
      <Routes>
        {/* Define the route for the landing page (homepage) */}
        <Route path="/" element={
          <div>
            <Header />
            <HeroSection />
            <Categories />
            <OfferBanner />
            <Products />
            <AboutUs />
            <FeaturedTreats />
            <Footer />
          </div>
        } />

        {/* Define the route for the login page */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </div>
  );
};







