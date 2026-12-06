import React from "react";
import { motion } from "framer-motion";
import { Flower2 } from "lucide-react";
import { whyChooseUsFeatures } from "../../constant/Home";

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-[#FFF5E8] px-5 py-16 md:px-10 md:py-20 lg:px-16">
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-3 block text-xs font-semibold uppercase tracking-[0.35em] text-[#C58A24]">
            The Heritage Difference
          </span>

          <h2 className="font-serif text-3xl font-bold text-[#682B12] md:text-3xl lg:text-3xl">
            Why Choose Heritage Bharat?
          </h2>

          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#C58A24]/60" />
            <Flower2 size={18} className="text-[#C58A24]" />
            <span className="h-px w-12 bg-[#C58A24]/60" />
          </div>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#825D49] md:text-base">
            More than just ethnic wear, Heritage Bharat brings you a beautiful
            expression of Indian tradition, artistry, and timeless elegance.
          </p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {whyChooseUsFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.id}
                variants={cardVariants}
                className="group rounded-xl border border-[#E8D5BC] bg-[#FFFAF3] px-6 py-9 text-center shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-[#C58A24]/60 hover:shadow-lg"
              >
                {/* Icon */}
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[#D9B77D] bg-[#F9EBD5] transition-all duration-300 group-hover:bg-[#682B12]">
                  <Icon
                    size={27}
                    strokeWidth={1.5}
                    className="text-[#8A451F] transition-colors duration-300 group-hover:text-[#FFF5E8]"
                  />
                </div>

                {/* Content */}
                <h3 className="mb-3 font-serif text-lg font-semibold text-[#682B12]">
                  {feature.title}
                </h3>

                <p className="text-sm leading-7 text-[#896B57]">
                  {feature.description}
                </p>

                <div className="mx-auto mt-6 h-0.5 w-10 bg-[#C58A24] transition-all duration-300 group-hover:w-16" />
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
