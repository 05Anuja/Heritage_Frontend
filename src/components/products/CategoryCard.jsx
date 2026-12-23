import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const CategoryCard = ({ category, onClick }) => {
  return (
    <button onClick={onClick} className="group w-full text-left">
      {/* Category Image */}
      <div className="relative aspect-4/5 overflow-hidden rounded-lg bg-[#F1E7D8]">
        <img
          src={category.image}
          alt={category.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500" />

        {/* Explore Icon */}
        <Link
          to={`/collections#${category.slug}`}
          aria-label={`Explore ${category.name} collection`}
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#FFFCF5] flex items-center justify-center text-[#542C1B] opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#542C1B] hover:text-white"
        >
          <ArrowUpRight size={17} />
        </Link>
      </div>

      {/* Category Name */}
      <div className="flex items-center justify-between mt-3">
        <h3 className="font-serif text-base md:text-lg text-[#542C1B] group-hover:text-[#A17B3C] transition-colors">
          {category.name}
        </h3>
      </div>
    </button>
  );
};

export default CategoryCard;
