import React, { useState } from "react";
import { FiShoppingBag, FiSearch, FiMenu, FiX } from "react-icons/fi";
import logo from "../../../assets/logo.png";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Nav links array (label + path)
  const navLinks = [
    { label: "Home", path: "/" },
    { label: "Services", path: "/services" },
    { label: "About", path: "/about" },
    { label: "Contact", path: "/contact" },
  ];

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-white shadow-md border-b border-gray-200 h-28 mb-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer">
          <img src={logo} alt="Car Doctor" className="h-16 w-16" />
          <span className="font-semibold text-gray-800 text-xl">
            Car Doctor
          </span>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="relative group hover:text-yellow-500 transition-colors"
            >
              {link.label}
              {/* Magical underline */}
              <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-yellow-500 transition-all group-hover:w-full"></span>
            </Link>
          ))}
        </nav>

        {/* Right Side Icons + Button */}
        <div className="flex items-center gap-4">
          <FiShoppingBag className="text-gray-600 w-5 h-5 cursor-pointer hover:text-yellow-500 transition-colors" />
          <FiSearch className="text-gray-600 w-5 h-5 cursor-pointer hover:text-yellow-500 transition-colors" />

          <button className="border border-yellow-500 text-yellow-500 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors hidden md:block">
            Appointment
          </button>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={toggleMenu} className="text-gray-600 w-6 h-6">
              {isOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <nav className="md:hidden bg-white border-t border-gray-200 px-6 py-4 flex flex-col gap-3 text-gray-700 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.path}
              className="hover:text-yellow-500 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <button className="border border-yellow-500 text-yellow-500 px-4 py-2 rounded hover:bg-yellow-500 hover:text-white transition-colors mt-2">
            Appointment
          </button>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
