import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import ProductCard from "./ProductCard";
import homeImg from "../../assets/home/skirt_set.png";

const products = [
  {
    id: 1,
    name: "Royal Embroidered Lehenga",
    slug: "royal-embroidered-lehenga",
    category: "Lehenga Sets",
    price: 8500,
    originalPrice: 10000,
    image: homeImg,
    badge: "Bestseller",
  },
  {
    id: 2,
    name: "Traditional Silk Dupatta",
    slug: "traditional-silk-dupatta",
    category: "Dupattas",
    price: 2200,
    image: homeImg,
    badge: "New Arrival",
  },
  {
    id: 3,
    name: "Designer Embroidered Blouse",
    slug: "designer-embroidered-blouse",
    category: "Blouses",
    price: 1800,
    image: homeImg,
    badge: "",
  },
  {
    id: 4,
    name: "Premium Ethnic Skirt",
    slug: "premium-ethnic-skirt",
    category: "Skirts",
    price: 3500,
    image: homeImg,
    badge: "Featured",
  },
  {
    id: 5,
    name: "Traditional Potli Bag",
    slug: "traditional-potli-bag",
    category: "Bags",
    price: 950,
    image: homeImg,
    badge: "",
  },
  {
    id: 6,
    name: "Festive Lehenga Set",
    slug: "festive-lehenga-set",
    category: "Lehenga Sets",
    price: 9200,
    image: homeImg,
    badge: "New Arrival",
  },
  {
    id: 7,
    name: "Floral Embroidered Dupatta",
    slug: "floral-embroidered-dupatta",
    category: "Dupattas",
    price: 2500,
    image: homeImg,
    badge: "",
  },
  {
    id: 8,
    name: "Classic Designer Blouse",
    slug: "classic-designer-blouse",
    category: "Blouses",
    price: 2100,
    image: homeImg,
    badge: "",
  },
];

const categories = [
  "All Products",
  "Lehenga Sets",
  "Dupattas",
  "Blouses",
  "Skirts",
  "Bags",
];

const ProductSection = () => {
  const [activeCategory, setActiveCategory] = useState("All Products");

  const filteredProducts =
    activeCategory === "All Products"
      ? products
      : products.filter((product) => product.category === activeCategory);

  return (
    <section className="bg-[#FDF0DC] py-16 md:py-20 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-10">
          <p className="text-[#A17B3C] text-[10px] md:text-xl tracking-[0.35em] font-semibold mb-3">
            HANDPICKED FOR YOU
          </p>

          <h2 className="font-serif text-2xl md:text-2xl text-[#542C1B] mb-4">
            Our Exclusive Collection
          </h2>

          <p className="text-sm md:text-base text-[#80664F] max-w-xl mx-auto leading-7">
            Discover timeless designs and beautifully crafted pieces that bring
            together tradition and contemporary elegance.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center justify-start md:justify-center gap-3 overflow-x-auto pb-3 mb-8 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`whitespace-nowrap px-5 py-2.5 text-xs md:text-sm rounded-full border transition-all duration-300 ${
                activeCategory === category
                  ? "bg-[#542C1B] text-white border-[#542C1B]"
                  : "bg-transparent text-[#80664F] border-[#DCCBB5] hover:border-[#542C1B] hover:text-[#542C1B]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Count */}
        <div className="flex justify-between items-center mb-5">
          <p className="text-xs text-[#8A7562]">
            Showing {filteredProducts.length} products
          </p>

          <Link
            to="/products"
            className="hidden sm:flex items-center gap-2 text-xs text-[#542C1B] hover:text-[#A17B3C] transition-colors"
          >
            View All Products
            <ArrowRight size={15} />
          </Link>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 md:gap-x-6 gap-y-9">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-center py-12 text-[#80664F]">
            No products available in this category.
          </p>
        )}

        {/* View All Button */}
        {/* <div className="text-center mt-12">
          <Link
            to="/collections"
            className="inline-flex items-center gap-3 bg-[#542C1B] text-white px-8 py-3.5 text-xs tracking-wider rounded-sm hover:bg-[#713D25] transition-all duration-300"
          >
            EXPLORE ALL COLLECTIONS
            <ArrowRight size={16} />
          </Link>
        </div> */}
      </div>
    </section>
  );
};

export default ProductSection;
