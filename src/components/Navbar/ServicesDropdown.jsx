import { useState } from "react";
import { Link } from "react-router-dom";

export default function ServicesDropdown() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Parent Menu */}
      <button className="px-3 py-2 font-medium hover:text-sky-600 transition-colors cursor-pointer">
        Services
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute left-0 top-full w-56 bg-white shadow-lg rounded-lg py-2 z-50">
          <Link
            to="/services/mobile-app"
            className="block px-4 py-2 text-gray-800 hover:bg-sky-100 cursor-pointer"
          >
            Mobile App Development
          </Link>
          <Link
            to="/services/web"
            className="block px-4 py-2 text-gray-800 hover:bg-sky-100 cursor-pointer"
          >
            Web Development
          </Link>
          <Link
            to="/services/ui-ux"
            className="block px-4 py-2 text-gray-800 hover:bg-sky-100 cursor-pointer"
          >
            UI/UX Development
          </Link>
          <Link
            to="/services/digital-marketing"
            className="block px-4 py-2 text-gray-800 hover:bg-sky-100 cursor-pointer"
          >
            Digital Marketing
          </Link>
        </div>
      )}
    </div>
  );
}
