import React from "react";
import CategoryCard from "./CategoryCard";
import homeImg from "../../assets/home/skirt_set.png";

const categories = [
  {
    id: 1,
    name: "Lehenga Sets",
    image: homeImg,
  },
  {
    id: 2,
    name: "Dupattas",
    image: homeImg,
  },
  {
    id: 3,
    name: "Blouses",
    image: homeImg,
  },
  {
    id: 4,
    name: "Skirts",
    image: homeImg,
  },
  {
    id: 5,
    name: "Bags",
    image: homeImg,
  },
  {
    id: 6,
    name: "Accessories",
    image: homeImg,
  },
];

const CategorySection = () => {
  const handleCategoryClick = (category) => {
    console.log("Selected category:", category.name);
  };

  return (
    <section className="bg-[#FFFCF5] py-16 md:py-20 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <div className="text-center mb-10 md:mb-12">
          <p className="text-[#A17B3C] text-[10px] md:text-xs tracking-[0.3em] font-semibold mb-3">
            FIND YOUR STYLE
          </p>

          <h2 className="font-serif text-3xl md:text-4xl text-[#542C1B] mb-4">
            Shop By Category
          </h2>

          <p className="text-sm text-[#80664F] max-w-xl mx-auto leading-7">
            Explore our thoughtfully curated range of ethnic wear and
            accessories, crafted to celebrate timeless Indian elegance.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-4 gap-y-8">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onClick={() => handleCategoryClick(category)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
