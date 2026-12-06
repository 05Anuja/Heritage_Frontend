import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

import { getProducts } from "../../services/productServices.js";

// Animation Variants
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp = {
  hidden: {
    opacity: 0,
    y: 35,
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

const fadeDown = {
  hidden: {
    opacity: 0,
    y: -25,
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

const ExploreOurCollection = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchBestSellers = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await getProducts();

        const allProducts = Array.isArray(response)
          ? response
          : Array.isArray(response?.products)
            ? response.products
            : Array.isArray(response?.data?.products)
              ? response.data.products
              : Array.isArray(response?.data)
                ? response.data
                : [];

        const bestSellers = allProducts.filter(
          (product) => product.bestseller === true,
        );

        setProducts(bestSellers);
      } catch (err) {
        console.error("Error fetching best sellers:", err);
        setError("Unable to load collections.");
      } finally {
        setLoading(false);
      }
    };

    fetchBestSellers();
  }, []);

  return (
    <section className="w-full bg-[#FDF7ED] py-10 md:py-20 lg:py-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
        {/* Section Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={containerVariants}
          className="text-center max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <motion.span
            variants={fadeDown}
            className="text-sm md:text-base tracking-[0.25em] uppercase font-semibold text-[#B87918] block"
          >
            Handpicked For You
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="font-serif text-3xl sm:text-3xl md:text-3xl font-bold text-[#54230E]"
          >
            Explore Our{" "}
            <span className="text-[#B87918] italic">Bestsellers</span>
          </motion.h2>

          {/* Decorative Divider */}
          <motion.div
            variants={fadeUp}
            className="flex items-center justify-center gap-3 my-5"
          >
            <span className="w-16 h-px bg-[#B87918]" />

            <motion.span
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-[#B87918] text-xl"
            >
              ✿
            </motion.span>

            <span className="w-16 h-px bg-[#B87918]" />
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="text-[#79513B] text-base md:text-lg font-serif leading-relaxed"
          >
            Discover our most loved designs, where timeless Indian traditions
            meet contemporary elegance.
          </motion.p>
        </motion.div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-87.5 md:h-105 rounded-xl bg-[#EBD9BF] animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center text-[#64260E] py-10"
          >
            {error}
          </motion.p>
        )}

        {/* Best Seller Products */}
        {!loading && !error && products.length > 0 && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7"
          >
            {products.map((product) => (
              <motion.div
                key={product._id}
                variants={fadeUp}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.3 },
                }}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500"
              >
                {/* Product Image */}
                <div className="relative aspect-3/4 overflow-hidden bg-[#F5E8D5]">
                  <motion.img
                    src={product.images?.[0]}
                    alt={product.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.7, ease: "easeOut" }}
                  />
                </div>

                {/* Product Details */}
                <div className="p-3 sm:p-4">
                  <h3 className="font-serif text-base sm:text-lg font-semibold text-[#54230E] line-clamp-1">
                    {product.name}
                  </h3>

                  {product.category && (
                    <p className="text-xs sm:text-sm text-[#987454] mt-1 capitalize">
                      {product.category}
                    </p>
                  )}

                  <Link
                    to="/products"
                    className="inline-flex items-center gap-2 mt-4 text-sm font-semibold text-[#64260E] hover:text-[#B87918] transition-colors"
                  >
                    View Product
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* No Bestsellers */}
        {!loading && !error && products.length === 0 && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center text-[#79513B] py-10 font-serif"
          >
            Our bestsellers are coming soon!
          </motion.p>
        )}

        {/* Explore All Products */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex justify-center mt-12 md:mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.06, y: -3 }}
            whileTap={{ scale: 0.96 }}
            transition={{ duration: 0.3 }}
          >
            <Link
              to="/products"
              className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-xl bg-[#64260E] text-[#FFF8ED] font-serif font-semibold text-base md:text-lg hover:bg-[#8B401D] transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              Explore Our Collections
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExploreOurCollection;
