import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home";
import AboutUs from "./components/AboutUs";
import Footer from "./components/Footer";
import WelcomeOverlay from "./components/WelcomeOverlay";
import Portfolio from "./components/Portfolio";
import Careers from "./components/Careers";
import Apply from "./components/Apply";
import Contact from "./components/Contact";
import Training from "./components/Training";
import BubblesButton from "./components/BubbleButton";
// inside Routes
<Route path="/careers" element={<Careers />} />


export default function App() {
  const location = useLocation();
  const [showFooter, setShowFooter] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  // Welcome screen timeout (3 sec me hide ho jayega)
  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  // Footer scroll logic
  useEffect(() => {
    setShowFooter(false);
    if (location.pathname === "/") {
      const handleScroll = () => {
        const bottomReached =
          window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 50;

        if (bottomReached) {
          setShowFooter(true);
        }
      };
      window.addEventListener("scroll", handleScroll);
      return () => window.removeEventListener("scroll", handleScroll);
    } else {
      setShowFooter(true);
    }
  }, [location.pathname]);

  return (
    <>
      {/* Welcome Overlay (pehle dikhega, fir slide up hoke hide hoga) */}
      <WelcomeOverlay isVisible={showWelcome} />

      {/* Normal App */}
      <Navbar />
 <Routes>
  <Route path="/" element={<Home />} />
  <Route path="/about" element={<AboutUs />} />
  <Route path="/portfolio" element={<Portfolio />} />
  <Route path="/careers" element={<Careers />} />
  <Route path="/apply" element={<Apply />} />
  <Route path="/contact" element={<Contact />} />
  <Route path="/training" element={<Training />} />
  <Route path="/bubbles" element={<BubblesButton />} />
</Routes>

{/* ✅ Footer contact page me hide hoga */}
{showFooter && location.pathname !== "/contact" && <Footer />}

      
    </>
  );
}
