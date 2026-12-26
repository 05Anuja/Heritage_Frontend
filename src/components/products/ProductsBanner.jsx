import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import bannerImg from "../../assets/products/productsBanner.png";

const ProductsBanner = () => {
  return (
    <section className="px-5 py-14 md:py-20 bg-[#FFFCF5]">
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-xl min-h-87.5 md:min-h-105 flex items-center justify-center">
          {/* Background Image */}
          <img
            src={bannerImg}
            alt="Heritage Bharat collection"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-[#28150F]/90" />

          {/* Content */}
          <div className="relative z-10 text-center max-w-2xl px-5 py-14">
            <p className="text-[#D9B978] text-[10px] md:text-xs tracking-[0.35em] font-semibold mb-5">
              THE HERITAGE BHARAT EXPERIENCE
            </p>

            <h2 className="font-serif text-3xl md:text-3xl text-white leading-tight mb-5">
              Tradition Woven Into Every Thread
            </h2>

            <p className="text-[#F1E5D8] text-sm md:text-base leading-7 mb-8">
              Every creation tells a story of timeless Indian craftsmanship,
              culture and elegance. Discover pieces that make every occasion
              special.
            </p>

            <Link
              to="/collections"
              className="inline-flex items-center gap-3 bg-[#F5E8D2] text-[#542C1B] px-7 py-3.5 text-xs tracking-wider rounded-sm hover:bg-white transition-all duration-300"
            >
              EXPLORE COLLECTIONS
              <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductsBanner;
