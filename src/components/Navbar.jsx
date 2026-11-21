import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, ArrowDownToLine } from "lucide-react";

import Logo from "../assets/Logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Explore Products", path: "/products" },
    { name: "Download Catalog", path: "/contact" },
  ];

  return (
    <nav className="w-full bg-[#FDF0DC] border-b border-[#E8C99F]/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-8">
        <div className="min-h-20.5 md:min-h-25 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="shrink-0">
            <img
              src={Logo}
              alt="Heritage Bharat"
              className="w-36 md:w-44 h-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="px-5 py-3 rounded-2xl text-[#54230E]
                text-base lg:text-lg font-semibold
                hover:bg-[#EBD0A9] hover:text-[#54230E]
                transition-all duration-300"
              >
                {link.name}
              </Link>
            ))}

            {/* Contact Us Button */}
            <Link
              to="/contact"
              className="px-7 py-3 rounded-2xl
              bg-[#64260E] text-[#EBD0A9]
              text-base lg:text-lg font-semibold
              border border-[#64260E]
              hover:bg-[#8A401D] hover:border-[#8A401D]
              shadow-sm hover:shadow-md
              transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#64260E] p-2"
            aria-label="Toggle navigation"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden flex flex-col gap-3 pb-6 pt-3 border-t border-[#E8D5B8]">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="px-5 py-3 rounded-lg text-[#54230E]
                font-semibold hover:bg-[#EBD0A9]
                transition-all duration-300"
              >
                {link.name}
              </Link>
            ))}

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="px-5 py-3 rounded-lg text-center
              bg-[#64260E] text-[#FFF8ED]
              font-semibold hover:bg-[#8A401D]
              transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
