import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "../Pages/Home/Home.jsx";
import Header from "../Components/Header/Header.jsx";
import Footer from "../Components/Footer/Footer.jsx";
import TestimonialSlider from "../Components/TestimonialSlider.jsx";
import ContactUs from "../Pages/Contactus/ContactUs.jsx";
import Home from "../Pages/Home/Home.jsx";

function AppRoutes() {
  return (
    <Router>
      <Header />
      <Home />
      <TestimonialSlider />
      <ContactUs />
      <Footer />
    </Router>
  );
}

export default AppRoutes;
