import React from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const CategoryCard = ({ category }) => {
  return (
    <div className="group w-full">
      {/* Category Image */}
      <div className="relative aspect-4/5 overflow-hidden rounded-lg bg-white">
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
          className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-[#FFFCF5] flex items-center justify-center text-[#542C1B] opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-all duration-300 hover:bg-[#542C1B] hover:text-white"
        >
          <ArrowUpRight size={17} />
        </Link>
      </div>

      {/* Category Name */}
      <div className="mt-3">
        <h3 className="font-serif text-base md:text-lg text-[#542C1B] group-hover:text-[#A17B3C] transition-colors">
          {category.name}
        </h3>
      </div>
    </div>
  );
};

export default CategoryCard;
