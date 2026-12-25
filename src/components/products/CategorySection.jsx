import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";

import CategoryCard from "./CategoryCard";
import homeImg from "../../assets/home/skirt_set.png";

const categories = [
  {
    id: 1,
    name: "Lehenga Sets",
    slug: "lehenga-sets",
    image: homeImg,
  },
  {
    id: 2,
    name: "Dupattas",
    slug: "dupattas",
    image: homeImg,
  },
  {
    id: 3,
    name: "Blouses",
    slug: "blouses",
    image: homeImg,
  },
  {
    id: 4,
    name: "Skirts",
    slug: "skirts",
    image: homeImg,
  },
  {
    id: 5,
    name: "Bags",
    slug: "bags",
    image: homeImg,
  },
  {
    id: 6,
    name: "Accessories",
    slug: "accessories",
    image: homeImg,
  },
];

const CategorySection = () => {
  return (
    <section className="bg-[#FBF0DE] py-16 md:py-20 px-5">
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

        {/* Navigation Buttons */}
        <div className="flex justify-end gap-3 mb-5">
          <button
            className="category-prev w-10 h-10 rounded-full border border-[#D8C6AE] flex items-center justify-center text-[#542C1B] hover:bg-[#542C1B] hover:text-white transition-all duration-300"
            aria-label="Previous categories"
          >
            <ChevronLeft size={19} />
          </button>

          <button
            className="category-next w-10 h-10 rounded-full border border-[#D8C6AE] flex items-center justify-center text-[#542C1B] hover:bg-[#542C1B] hover:text-white transition-all duration-300"
            aria-label="Next categories"
          >
            <ChevronRight size={19} />
          </button>
        </div>

        {/* Infinite Category Slider */}
        <Swiper
          modules={[Navigation]}
          loop={true}
          speed={700}
          spaceBetween={20}
          slidesPerView={2}
          navigation={{
            prevEl: ".category-prev",
            nextEl: ".category-next",
          }}
          breakpoints={{
            640: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 24,
            },
          }}
          className="category-swiper"
        >
          {categories.map((category) => (
            <SwiperSlide key={category.id}>
              <CategoryCard category={category} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default CategorySection;
