import React from "react";
import { Flower2 } from "lucide-react";

const OurHeritage = () => {
  return (
    <section className="w-full bg-[#FDF0DC] py-16 md:py-20 lg:py-16">
      <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
        {/* Section Label */}
        <span className="text-sm md:text-base tracking-[0.3em] uppercase font-semibold text-[#B87918]">
          Our Story
        </span>

        {/* Heading */}
        <h2 className="font-serif text-3xl sm:text-2xl md:text-2xl lg:text-2xl font-bold text-[#54230E] leading-tight">
          Rooted in Tradition,{" "}
          <span className=" text-[#B87918] italic mt-2">
            Designed for Today.
          </span>
        </h2>

        {/* Decorative Divider */}
        <div className="flex items-center justify-center gap-4 my-7">
          <span className="w-14 md:w-24 h-px bg-[#B87918]" />
          <Flower2 size={25} className="text-[#B87918]" />
          <span className="w-14 md:w-24 h-px bg-[#B87918]" />
        </div>

        {/* Brand Description */}
        <div className="max-w-3xl mx-auto space-y-5">
          <p className="text-base sm:text-lg md:text-xl font-serif leading-7 text-[#79513B]">
            Heritage Bharat celebrates the timeless beauty of Indian ethnic
            fashion, bringing together traditional inspiration, intricate
            details and contemporary elegance.
          </p>

          <p className="text-base sm:text-lg md:text-xl font-serif leading-7 text-[#79513B]">
            From elegant lehenga sets to beautifully crafted ethnic wear and
            skirt sets, our collections reflect the richness of Indian culture
            and the beauty of dressing with grace.
          </p>
        </div>

        {/* Brand Tagline */}
        <p className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#64260E] mt-9">
          Wear Tradition. Embrace Elegance.
        </p>
      </div>
    </section>
  );
};

export default OurHeritage;
