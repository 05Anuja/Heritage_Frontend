import React, { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

import Logo from "../assets/Logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Products", path: "/products" },
    { name: "Collections", path: "/collections" },
  ];

  const linkClass = ({ isActive }) =>
    `px-5 py-3 rounded-2xl text-[#54230E]
    text-base lg:text-lg font-semibold
    transition-all duration-300
    ${isActive ? "bg-[#EBD0A9]" : "hover:bg-[#EBD0A9] hover:text-[#54230E]"}`;

  const mobileLinkClass = ({ isActive }) =>
    `px-5 py-3 rounded-lg text-[#54230E]
    font-semibold transition-all duration-300
    ${isActive ? "bg-[#EBD0A9]" : "hover:bg-[#EBD0A9]"}`;

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="w-full bg-[#FDF0DC] border-b border-[#E8C99F]/60 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <div className="min-h-20.5 md:min-h-25 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="shrink-0">
            <img
              src={Logo}
              alt="Heritage Bharat"
              className="w-36 md:w-44 h-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3 lg:gap-5">
            {navLinks.map((link) => (
              <NavLink key={link.name} to={link.path} className={linkClass}>
                {link.name}
              </NavLink>
            ))}

            {/* Contact Us */}
            <NavLink
              to="/contact-us"
              className={({ isActive }) =>
                `px-7 py-3 rounded-2xl
                bg-[#64260E] text-[#EBD0A9]
                text-base lg:text-lg font-semibold
                border border-[#64260E]
                shadow-sm hover:shadow-md
                transition-all duration-300
                ${
                  isActive
                    ? "bg-[#8A401D] border-[#8A401D]"
                    : "hover:bg-[#8A401D] hover:border-[#8A401D]"
                }`
              }
            >
              Contact Us
            </NavLink>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#64260E] p-2"
            aria-label="Toggle navigation"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden flex flex-col gap-3 pb-6 pt-3 border-t border-[#E8D5B8]">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                onClick={closeMenu}
                className={mobileLinkClass}
              >
                {link.name}
              </NavLink>
            ))}

            <NavLink
              to="/contact-us"
              onClick={closeMenu}
              className={({ isActive }) =>
                `px-5 py-3 rounded-lg text-center
                bg-[#64260E] text-[#FFF8ED]
                font-semibold transition-all duration-300
                ${isActive ? "bg-[#8A401D]" : "hover:bg-[#8A401D]"}`
              }
            >
              Contact Us
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
