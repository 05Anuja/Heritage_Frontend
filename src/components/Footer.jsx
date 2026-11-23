import React from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "lucide-react";

import Logo from "../assets/Logo.png";
import { FaFacebookF, FaInstagram } from "react-icons/fa";

const Footer = () => {
  const handleBackToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <footer className="bg-[#FDF0DC] border-t border-[#E8D5B8]">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-10 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <Link to="/">
              <img
                src={Logo}
                alt="Heritage Bharat"
                className="w-40 h-auto object-contain"
              />
            </Link>

            <p className="text-[#79513B] font-serif text-sm leading-5 mt-4 max-w-sm">
              Celebrating the beauty of Indian ethnic fashion with timeless
              traditions and contemporary elegance.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-bold text-[#54230E] mb-5">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3">
              <Link
                to="/"
                className="text-sm text-[#79513B] hover:text-[#B87918] transition-colors"
              >
                Home
              </Link>

              <Link
                to="/products"
                className="text-sm text-[#79513B] hover:text-[#B87918] transition-colors"
              >
                Explore Products
              </Link>

              <Link
                to="/contact"
                className="text-sm text-[#79513B] hover:text-[#B87918] transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-lg font-serif font-bold text-[#54230E] mb-5">
              Follow Us
            </h3>

            <p className="text-sm text-[#79513B] mb-4">
              Stay connected with us for the latest collections and styles.
            </p>

            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-[#64260E] text-[#FFF8ED] flex items-center justify-center hover:bg-[#B87918] transition-colors"
              >
                <FaInstagram size={19} />
              </a>

              <a
                href="#"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-[#64260E] text-[#FFF8ED] flex items-center justify-center hover:bg-[#B87918] transition-colors"
              >
                <FaFacebookF size={19} />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-[#E8D5B8] mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#79513B] text-center">
            © {new Date().getFullYear()} Heritage Bharat. All Rights Reserved.
          </p>

          <button
            onClick={handleBackToTop}
            className="flex items-center gap-2 text-sm font-semibold text-[#64260E] hover:text-[#B87918] transition-colors"
          >
            Back to Top
            <ArrowUp size={17} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
