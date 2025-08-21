import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import gsap from "gsap";
import CMLogo from "../../assets/logo/CM.png";

import ServicesDropdown from "./ServicesDropdown"; // 👈 Dropdown import

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const linkRefs = useRef([]);

  const menuItems = [
    { name: "Home", link: "/" },
    { name: "About Us", link: "/about" },
    { name: "Portfolio", link: "/portfolio" },
    // 👇 Services dropdown alag render hoga
    { name: "Careers", link: "/careers" },
    { name: "Training", link: "/training" },
    { name: "Contact", link: "/contact" },
  ];

  // Animate links on mount
  useEffect(() => {
    gsap.fromTo(
      linkRefs.current,
      { y: -20, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1,
      }
    );
  }, []);

  // Hover animation
  const handleMouseEnter = (index) => {
    gsap.to(linkRefs.current[index], {
      scale: 1.15,
      color: "#0284c7",
      duration: 0.3,
    });
  };

  const handleMouseLeave = (index) => {
    gsap.to(linkRefs.current[index], {
      scale: 1,
      color: "#000000",
      duration: 0.3,
    });
  };

  return (
    <nav className="bg-white text-black shadow-md fixed top-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Link to="/">
              <img src={CMLogo} alt="Logo" className="h-8" />
            </Link>
            <span className="text-lg font-semibold">
              CodeMechanism Infotech
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 font-medium items-center">
            {menuItems.map((item, index) => (
              <div key={item.name} className="flex items-center">
                <Link
                  to={item.link}
                  ref={(el) => (linkRefs.current[index] = el)}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={() => handleMouseLeave(index)}
                  className="transition-colors duration-200"
                >
                  {item.name}
                </Link>

                {/* ✅ Portfolio ke baad dropdown with spacing */}
                {item.name === "Portfolio" && (
                  <div className="ml-8">
                    <ServicesDropdown />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Social Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://instagram.com/ghibalinazam"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-600 transition-colors duration-200"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-600 transition-colors duration-200"
            >
              <FaLinkedin size={20} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="focus:outline-none"
            >
              {isOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="black"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="black"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-4 pb-3 space-y-2">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              to={item.link}
              className="block py-2 hover:text-sky-600 transition-colors duration-200"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}

          {/* ✅ Mobile me bhi Services list */}
          <div>
            <p className="font-semibold text-gray-600 mt-2">Services</p>
            <ul className="pl-4 space-y-1">
              <li>
                <Link to="/services/mobile" onClick={() => setIsOpen(false)}>
                  Mobile Development
                </Link>
              </li>
              <li>
                <Link to="/services/web" onClick={() => setIsOpen(false)}>
                  Web Development
                </Link>
              </li>
              <li>
                <Link to="/services/uiux" onClick={() => setIsOpen(false)}>
                  UI/UX Development
                </Link>
              </li>
              <li>
                <Link to="/services/marketing" onClick={() => setIsOpen(false)}>
                  Digital Marketing
                </Link>
              </li>
            </ul>
          </div>

          {/* Mobile Social Icons */}
          <div className="flex space-x-4 pt-2">
            <a
              href="https://instagram.com/ghibalinazam"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-600 transition-colors duration-200"
            >
              <FaInstagram size={20} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-600 transition-colors duration-200"
            >
              <FaLinkedin size={20} />
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
