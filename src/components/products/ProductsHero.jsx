import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Flower } from "lucide-react";

const ProductsHero = () => {
  return (
    <section className="bg-[#FBF0DE] px-5 py-14 md:py-20">
      <div className="max-w-4xl mx-auto text-center">
        {/* Eyebrow */}
        <p className="text-[#A17B3C] text-[10px] md:text-xl tracking-[0.35em] uppercase font-semibold mb-4">
          Discover The Art Of Indian Fashion
        </p>

        {/* Heading */}
        <h1 className="font-serif text-xl sm:text-xl md:text-2xl text-[#542C1B] leading-tight mb-5">
          Explore Our Products
        </h1>

        {/* Description */}
        <p className="text-[#80664F] text-sm md:text-base leading-7 max-w-2xl mx-auto">
          From beautifully crafted lehengas to timeless ethnic accessories,
          discover pieces that celebrate the beauty of Indian tradition and
          contemporary elegance.
        </p>

        {/* Breadcrumb */}
        <div className="flex items-center justify-center gap-2 mt-8 text-xs">
          <Link
            to="/"
            className="text-[#8A7562] hover:text-[#6D3019] transition-colors"
          >
            Home
          </Link>

          <ChevronRight size={13} className="text-[#A17B3C]" />

          <span className="text-[#6D3019] font-medium">Products</span>
        </div>
      </div>
    </section>
  );
};

export default ProductsHero;
