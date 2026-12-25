import React from "react";
import ProductsHero from "../components/products/ProductsHero";
import CategorySection from "../components/products/CategorySection";
import ProductSection from "../components/products/ProductSection";
import ProductsBanner from "../components/products/ProductsBanner";

const Products = () => {
  return (
    <main>
      <ProductsHero />
      {/* <CategorySection /> */}
      <ProductSection />
      <ProductsBanner />
    </main>
  );
};

export default Products;
