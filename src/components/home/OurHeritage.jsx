import React from "react";
import { Flower2 } from "lucide-react";
import { motion } from "framer-motion";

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
  hidden: {
    opacity: 0,
    y: 30,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const fadeDown = {
  hidden: {
    opacity: 0,
    y: -20,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

const OurHeritage = () => {
  return (
    <section className="w-full bg-[#FDF0DC] py-16 md:py-20 lg:py-16 overflow-hidden">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        className="max-w-4xl mx-auto px-6 md:px-10 text-center"
      >
        {/* Section Label */}
        <motion.span
          variants={fadeDown}
          className="text-sm md:text-base tracking-[0.3em] uppercase font-semibold text-[#B87918] block"
        >
          Our Story
        </motion.span>

        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          className="font-serif text-3xl sm:text-2xl md:text-2xl lg:text-2xl font-bold text-[#54230E] leading-tight"
        >
          Rooted in Tradition,{" "}
          <span className="text-[#B87918] italic mt-2">
            Designed for Today.
          </span>
        </motion.h2>

        {/* Decorative Divider */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center gap-4 my-7"
        >
          <span className="w-14 md:w-24 h-px bg-[#B87918]" />

          <motion.div
            animate={{ rotate: [0, 15, -15, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <Flower2 size={25} className="text-[#B87918]" />
          </motion.div>

          <span className="w-14 md:w-24 h-px bg-[#B87918]" />
        </motion.div>

        {/* Brand Description */}
        <motion.div
          variants={containerVariants}
          className="max-w-3xl mx-auto space-y-5"
        >
          <motion.p
            variants={fadeUp}
            className="text-base sm:text-lg md:text-xl font-serif leading-7 text-[#79513B]"
          >
            Heritage Bharat celebrates the timeless beauty of Indian ethnic
            fashion, bringing together traditional inspiration, intricate
            details and contemporary elegance.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="text-base sm:text-lg md:text-xl font-serif leading-7 text-[#79513B]"
          >
            From elegant lehenga sets to beautifully crafted ethnic wear and
            skirt sets, our collections reflect the richness of Indian culture
            and the beauty of dressing with grace.
          </motion.p>
        </motion.div>

        {/* Brand Tagline */}
        <motion.p
          variants={fadeUp}
          className="font-serif italic text-lg sm:text-xl md:text-2xl text-[#64260E] mt-9"
        >
          Wear Tradition. Embrace Elegance.
        </motion.p>
      </motion.div>
    </section>
  );
};

export default OurHeritage;
