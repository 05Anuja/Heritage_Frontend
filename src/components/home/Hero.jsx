import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Flower2, Leaf, Shirt } from "lucide-react";

import HeroBg from "../../assets/home/hero_image.png";
import ethnic_wear from "../../assets/home/ethnic_wear.png";
import lehenga_set from "../../assets/home/lehenga_set.png";
import skirt_set from "../../assets/home/skirt_set.png";

const Hero = () => {
  return (
    <section
      className="
        relative w-full
        min-h-162.5 md:min-h-full lg:min-h-full
        bg-no-repeat
        bg-left
        bg-size-[auto-100%]
        md:bg-cover
        md:bg-center
        flex items-center
      "
      style={{
        backgroundImage: `url(${HeroBg})`,
        backgroundColor: "#FFF0D9",
      }}
    >
      {/* Light overlay for better text visibility */}
      <div className="absolute inset-0 bg-linear-to-r from-[#fff0d9]/50 via-[#fff0d9]/20 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-18 py-5">
        <div className="max-w-xl text-center md:text-left">
          {/* Introduction Paragraph */}
          <p className="max-w-xl text-base sm:text-lg md:text-xl lg:text-lg font-serif font-medium leading-relaxed md:leading-[1.8] text-[#612c17] text-center md:text-left tracking-wide">
            Heritage Bharat celebrates the beauty of Indian ethnic fashion by
            bringing together timeless traditions and contemporary style. From
            elegant lehenga sets to beautifully crafted ethnic wear and skirt
            sets, every collection reflects the richness of Indian culture,
            intricate detailing, and graceful designs.
          </p>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center md:justify-start gap-3 my-5">
            <span className="w-16 md:w-24 h-0.5 bg-[#713719]" />
            <Leaf className="text-[#713719]" size={27} />
            <span className="w-16 md:w-24 h-0.5 bg-[#713719]" />
          </div>

          {/* Tagline */}
          <p className="font-serif italic text-2xl lg:text-2xl sm:text-3xl md:text-4xl text-[#612c17] leading-snug">
            Wear Tradition. Embrace Elegance.
          </p>

          {/* Categories */}
          <div className="flex items-center justify-center md:justify-start gap-4 sm:gap-7 mt-9 mb-10">
            {/* Ethnic Wear */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-[#301007] flex items-center justify-center p-1">
                <img
                  src={ethnic_wear}
                  alt="Ethnic Wear"
                  className="w-9 h-9 sm:w-12 sm:h-12 object-contain"
                />
              </div>
              <span className="text-sm sm:text-base font-serif font-semibold text-[#54230e]">
                Ethnic Wear
              </span>
            </div>

            <div className="w-px h-16 bg-[#c99d60]/60" />

            {/* Lehenga Sets */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-[#301007] flex items-center justify-center p-1">
                <img
                  src={lehenga_set}
                  alt="Lehenga Sets"
                  className="w-9 h-9 sm:w-12 sm:h-12 object-contain"
                />
              </div>
              <span className="text-sm sm:text-base font-serif font-semibold text-[#54230e]">
                Lehenga Sets
              </span>
            </div>

            <div className="w-px h-16 bg-[#c99d60]/60" />

            {/* Skirt Sets */}
            <div className="flex flex-col items-center gap-2">
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-[#301007] flex items-center justify-center p-1">
                <img
                  src={skirt_set}
                  alt="Skirt Sets"
                  className="w-9 h-9 sm:w-12 sm:h-12 object-contain"
                />
              </div>
              <span className="text-sm sm:text-base font-serif font-semibold text-[#54230e]">
                Skirt Sets
              </span>
            </div>
          </div>

          {/* CTA */}
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-4 px-4 py-3 rounded-2xl bg-[#64260e] text-[#EBD0A9] font-serif text-lg sm:text-xl lg:text-lg font-semibold shadow-lg hover:bg-[#8b3d19] transition-all duration-300 hover:scale-105"
          >
            Explore Our Products
            <ArrowRight size={23} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
