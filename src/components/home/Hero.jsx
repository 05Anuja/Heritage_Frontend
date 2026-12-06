import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Leaf } from "lucide-react";
import { motion } from "framer-motion";

import HeroBg from "../../assets/home/hero_image.png";
import ethnic_wear from "../../assets/home/ethnic_wear.png";
import lehenga_set from "../../assets/home/lehenga_set.png";
import skirt_set from "../../assets/home/skirt_set.png";

// Animation Variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.9,
      ease: "easeOut",
    },
  },
};

const Hero = () => {
  const categories = [
    {
      name: "Ethnic Wear",
      image: ethnic_wear,
    },
    {
      name: "Lehenga Sets",
      image: lehenga_set,
    },
    {
      name: "Skirt Sets",
      image: skirt_set,
    },
  ];

  return (
    <section
      className="
        relative w-full overflow-hidden
        min-h-162.5 md:min-h-full lg:min-h-full
        bg-no-repeat bg-left bg-size-[auto-100%]
        md:bg-cover md:bg-center
        flex items-center
      "
      style={{
        backgroundImage: `url(${HeroBg})`,
        backgroundColor: "#FFF0D9",
      }}
    >
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-[#fff0d9]/50 via-[#fff0d9]/20 to-transparent" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-18 py-5">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-xl text-center md:text-left"
        >
          {/* Introduction Paragraph */}
          <motion.p
            variants={fadeLeft}
            className="max-w-xl text-base sm:text-lg md:text-xl lg:text-lg font-serif font-medium leading-relaxed md:leading-[1.8] text-[#612c17] text-center md:text-left tracking-wide"
          >
            Heritage Bharat celebrates the beauty of Indian ethnic fashion by
            bringing together timeless traditions and contemporary style. From
            elegant lehenga sets to beautifully crafted ethnic wear and skirt
            sets, every collection reflects the richness of Indian culture,
            intricate detailing, and graceful designs.
          </motion.p>

          {/* Decorative Divider */}
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center md:justify-start gap-3 my-5"
          >
            <span className="w-16 md:w-24 h-0.5 bg-[#713719]" />
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <Leaf className="text-[#713719]" size={27} />
            </motion.div>
            <span className="w-16 md:w-24 h-0.5 bg-[#713719]" />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={fadeUp}
            className="font-serif italic text-2xl lg:text-2xl sm:text-3xl md:text-4xl text-[#612c17] leading-snug"
          >
            Wear Tradition. Embrace Elegance.
          </motion.p>

          {/* Categories */}
          <motion.div
            variants={containerVariants}
            className="flex items-center justify-center md:justify-start gap-4 sm:gap-7 mt-9 mb-10"
          >
            {categories.map((category, index) => (
              <React.Fragment key={category.name}>
                {index !== 0 && (
                  <motion.div
                    variants={fadeUp}
                    className="w-px h-16 bg-[#c99d60]/60"
                  />
                )}

                <motion.div
                  variants={fadeUp}
                  whileHover={{ y: -7, scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                  className="flex flex-col items-center gap-2 cursor-pointer"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full border border-[#301007] flex items-center justify-center p-1 transition-all duration-300 hover:border-[#c58a24] hover:shadow-md">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-9 h-9 sm:w-12 sm:h-12 object-contain"
                    />
                  </div>

                  <span className="text-sm sm:text-base font-serif font-semibold text-[#54230e]">
                    {category.name}
                  </span>
                </motion.div>
              </React.Fragment>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div variants={fadeUp}>
            <motion.div
              whileHover={{ scale: 1.06, y: -3 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.3 }}
              className="inline-block"
            >
              <Link
                to="/products"
                className="inline-flex items-center justify-center gap-4 px-4 py-3 rounded-2xl bg-[#64260e] text-[#EBD0A9] font-serif text-lg sm:text-xl lg:text-lg font-semibold shadow-lg hover:bg-[#8b3d19] transition-all duration-300"
              >
                Explore Our Products
                <ArrowRight size={23} />
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
