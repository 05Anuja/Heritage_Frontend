import React from "react";
import { Heart, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <div className="group">
      {/* Product Image */}
      <div className="relative aspect-3/4 overflow-hidden rounded-lg bg-[#F1E7D8]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Product Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-[#78371E] text-white text-[10px] tracking-wide px-3 py-1.5 rounded-sm">
            {product.badge}
          </span>
        )}

        {/* Wishlist */}
        {/* <button
          type="button"
          aria-label={`Add ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-[#FFFCF5] flex items-center justify-center text-[#542C1B] hover:bg-[#542C1B] hover:text-white transition-all"
        >
          <Heart size={17} />
        </button> */}

        {/* View Product */}
        <Link
          to={`/product/${product.slug}`}
          className="absolute bottom-0 left-0 w-full bg-[#542C1B]/90 text-white py-3 flex items-center justify-center gap-2 text-xs tracking-wide opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300"
        >
          View Product
          <ArrowUpRight size={15} />
        </Link>
      </div>

      {/* Product Information */}
      <div className="pt-3">
        <p className="text-[10px] text-[#A17B3C] tracking-wider mb-1 uppercase">
          {product.category}
        </p>

        <h3 className="font-serif text-sm md:text-base text-[#542C1B] line-clamp-1">
          {product.name}
        </h3>

        {/* <div className="flex items-center gap-2 mt-2">
          <span className="text-sm font-medium text-[#542C1B]">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.originalPrice && (
            <span className="text-xs text-[#9A8877] line-through">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div> */}
      </div>
    </div>
  );
};

export default ProductCard;
