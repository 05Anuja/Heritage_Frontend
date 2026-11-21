import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Flower2, Leaf, Shirt } from "lucide-react";

// Import your background image
import HeroBg from "../../assets/hero/hero_image.png";

const Hero = () => {
  return (
    <section
      className="relative w-full min-h-162.5 md:min-h-full lg:min-h-full bg-cover bg-center bg-no-repeat flex items-center"
      style={{
        backgroundImage: `url(${HeroBg})`,
      }}
    >
      {/* Light overlay for better text visibility */}
      <div className="absolute inset-0 bg-linear-to-r from-[#fff0d9]/50 via-[#fff0d9]/20 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16">
        <div className="max-w-xl text-center md:text-left">
          {/* Brand Logo */}
          <div className="flex justify-center md:justify-start mb-5"></div>

          {/* Heading */}
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-4xl font-bold leading-tight text-[#54230e]">
            Heritage <span className="text-[#b87918]">Bharat</span>
          </h1>

          {/* Decorative Divider */}
          <div className="flex items-center justify-center md:justify-start gap-3 my-5">
            <span className="w-16 md:w-24 h-0.5 bg-[#713719]" />
            <Flower2 className="text-[#713719]" size={27} />
            <span className="w-16 md:w-24 h-0.5 bg-[#713719]" />
          </div>

          {/* Tagline */}
          <p className="font-serif italic text-2xl lg:text-2xl sm:text-3xl md:text-4xl text-[#612c17] leading-snug">
            Traditional Elegance for the Modern Woman
          </p>

          {/* Categories */}
          <div className="flex items-center justify-center md:justify-start gap-4 sm:gap-7 mt-9 mb-10">
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 sm:w-16 sm:h-16 rounded-full border border-[#301007] flex items-center justify-center">
                <Leaf className="text-[#713719]" size={27} />
              </div>
              <span className="text-sm sm:text-base font-serif font-semibold text-[#54230e]">
                Ethnic Wear
              </span>
            </div>

            <div className="w-px h-16 bg-[#c99d60]/60" />

            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 sm:w-16 sm:h-16 rounded-full border border-[#301007] flex items-center justify-center">
                <Flower2 className="text-[#713719]" size={27} />
              </div>
              <span className="text-sm sm:text-base font-serif font-semibold text-[#54230e]">
                Lehenga Sets
              </span>
            </div>

            <div className="w-px h-16 bg-[#c99d60]/60" />

            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 sm:w-16 sm:h-16 rounded-full border border-[#301007] flex items-center justify-center">
                <Shirt className="text-[#713719]" size={27} />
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
            Explore the Collection
            <ArrowRight size={23} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
