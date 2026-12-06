import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

const HomeCTA = () => {
  return (
    <section className="relative overflow-hidden bg-[#64260E] px-5 py-10 md:py-10 lg:py-10">
      {/* Decorative Elements */}
      <div className="absolute -top-20 -left-16 w-64 h-64 rounded-full border border-[#EBD0A9]/15" />
      <div className="absolute -bottom-24 -right-16 w-72 h-72 rounded-full border border-[#EBD0A9]/15" />

      <motion.div
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Label */}
        <div className="flex items-center justify-center gap-3 mb-5">
          <Sparkles size={18} className="text-[#EBD0A9]" />

          <span className="text-xs md:text-sm tracking-[0.35em] uppercase font-semibold text-[#EBD0A9]">
            Discover Heritage Bharat
          </span>

          <Sparkles size={18} className="text-[#EBD0A9]" />
        </div>

        {/* Heading */}
        <h2 className="font-serif text-2xl sm:text-2xl md:text-3xl lg:text-3xl font-bold text-[#FFF5E8] leading-tight">
          Your Next Favourite Look
          <br />
          <span className="italic text-[#EBD0A9]">Awaits You.</span>
        </h2>

        {/* Description */}
        <p className="max-w-2xl mx-auto mt-6 text-sm sm:text-base md:text-lg font-serif leading-8 text-[#F2DDC3]">
          Celebrate every occasion with timeless ethnic elegance. Explore our
          thoughtfully curated collections and find styles that beautifully
          reflect your individuality.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-9">
          <motion.div
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              to="/collections"
              className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-xl bg-[#FDF0DC] text-[#64260E] font-serif font-semibold text-base md:text-lg shadow-lg hover:bg-[#EBD0A9] transition-colors duration-300"
            >
              Explore Collections
              <ArrowRight size={20} />
            </Link>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.96 }}
          >
            <Link
              to="/contact-us"
              className="inline-flex items-center justify-center px-8 py-3.5 rounded-xl border border-[#EBD0A9] text-[#FFF5E8] font-serif font-semibold text-base md:text-lg hover:bg-[#FFF5E8]/10 transition-all duration-300"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>

        {/* Tagline */}
        <p className="mt-8 font-serif italic text-sm md:text-base text-[#EBD0A9]/80">
          Wear Tradition. Embrace Elegance.
        </p>
      </motion.div>
    </section>
  );
};

export default HomeCTA;
