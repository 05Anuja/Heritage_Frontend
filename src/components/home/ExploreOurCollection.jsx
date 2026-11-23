import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";

// Use your existing product API service
import { getProducts } from "../../services/productServices.js";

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

        // console.log("Products API Response:", response);

        // Handle different possible response structures
        const allProducts = Array.isArray(response)
          ? response
          : Array.isArray(response?.products)
            ? response.products
            : Array.isArray(response?.data?.products)
              ? response.data.products
              : Array.isArray(response?.data)
                ? response.data
                : [];

        // Filter bestsellers
        const bestSellers = allProducts.filter(
          (product) => product.bestseller === true,
        );

        // console.log("Best Seller Products:", bestSellers);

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
    <section className="w-full bg-[#FDF7ED] py-10 md:py-20 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <span className="text-sm md:text-base tracking-[0.25em] uppercase font-semibold text-[#B87918]">
            Handpicked For You
          </span>

          <h2 className="font-serif text-3xl sm:text-3xl md:text-3xl font-bold text-[#54230E]">
            Explore Our{" "}
            <span className="text-[#B87918] italic">Bestsellers</span>
          </h2>

          <div className="flex items-center justify-center gap-3 my-5">
            <span className="w-16 h-px bg-[#B87918]" />
            <span className="text-[#B87918] text-xl">✿</span>
            <span className="w-16 h-px bg-[#B87918]" />
          </div>

          <p className="text-[#79513B] text-base md:text-lg font-serif leading-relaxed">
            Discover our most loved designs, where timeless Indian traditions
            meet contemporary elegance.
          </p>
        </div>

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
          <p className="text-center text-[#64260E] py-10">{error}</p>
        )}

        {/* Best Seller Products */}
        {!loading && !error && products.length > 0 && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-7">
            {products.map((product) => (
              <div
                key={product._id}
                className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500"
              >
                {/* Product Image */}
                <div className="relative aspect-3/4 overflow-hidden bg-[#F5E8D5]">
                  <img
                    src={product.images?.[0]}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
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
              </div>
            ))}
          </div>
        )}

        {/* No Bestsellers */}
        {!loading && !error && products.length === 0 && (
          <p className="text-center text-[#79513B] py-10 font-serif">
            Our bestsellers are coming soon!
          </p>
        )}

        {/* Explore All Products */}
        <div className="flex justify-center mt-12 md:mt-16">
          <Link
            to="/products"
            className="inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-xl bg-[#64260E] text-[#FFF8ED] font-serif font-semibold text-base md:text-lg hover:bg-[#8B401D] transition-all duration-300 shadow-md hover:shadow-lg"
          >
            Explore Our Collections
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExploreOurCollection;
