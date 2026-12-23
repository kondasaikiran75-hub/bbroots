"use client";
 
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { products } from "../../../data/products";
 import { useProductStore } from "../../store/zustand/useProductStore";
const categories = [
  "All Products",
  ...new Set(products.map((product) => product.category)),
];
 
const MAX_PRICE = Math.ceil(
  Math.max(0, ...products.map((product) => product.price)) / 100
) * 100;
 
export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All Products");
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE);
  const [sortBy, setSortBy] = useState("default");
 
  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.description
          .toLowerCase()
          .includes(search.toLowerCase());
 
      const matchesCategory =
        selectedCategory === "All Products" ||
        product.category === selectedCategory;
 
      const matchesPrice = product.price <= maxPrice;
 
      return matchesSearch && matchesCategory && matchesPrice;
    });
 
    switch (sortBy) {
      case "price-low":
        return result.sort((a, b) => a.price - b.price);
 
      case "price-high":
        return result.sort((a, b) => b.price - a.price);
 
      case "name":
        return result.sort((a, b) =>
          a.name.localeCompare(b.name)
        );
 
      default:
        return result;
    }
  }, [search, selectedCategory, maxPrice, sortBy]);
 
  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("All Products");
    setMaxPrice(MAX_PRICE);
    setSortBy("default");
  };
  const productsFethed = useProductStore(
    (state) => state.products
  );
  console.log("Products from Zustand Store:", productsFethed);

  const loading = useProductStore(
    (state) => state.loding
  );

  const error = useProductStore(
    (state) => state.error
  );

  const fetchProducts = useProductStore(
    (state) => state.fetchProducts
  );

  useEffect(() => {
    fetchProducts();
  }, []);
 
  return (
    <main className="min-h-screen bg-[#FFF8EB]">
 
      {/* SHOP BANNER */}
      <section className="bg-[#123524] px-5 py-16 text-center text-white">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
          Goodness from our Roots
        </p>
 
        <h1 className="mb-4 text-4xl font-bold md:text-5xl">
          Shop Our Products
        </h1>
 
        <p className="mx-auto max-w-2xl text-base leading-7 text-gray-200">
          Explore our collection of natural and wholesome food
          products, thoughtfully selected for your everyday needs.
        </p>
      </section>
 
      {/* MAIN SHOP CONTENT */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
 
        {/* SEARCH AND SORT */}
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
 
          <div className="w-full md:max-w-md">
            <label
              htmlFor="product-search"
              className="mb-2 block text-sm font-semibold text-[#123524]"
            >
              Search Products
            </label>
 
            <input
              id="product-search"
              type="search"
              placeholder="Search honey, ghee, moringa..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-5 py-3 text-[#123524] outline-none focus:border-[#123524] focus:ring-2 focus:ring-[#123524]/20"
            />
          </div>
 
          <div className="w-full md:w-56">
            <label
              htmlFor="sort-products"
              className="mb-2 block text-sm font-semibold text-[#123524]"
            >
              Sort By
            </label>
 
            <select
              id="sort-products"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-[#123524] outline-none focus:border-[#123524]"
            >
              <option value="default">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="name">Name: A to Z</option>
            </select>
          </div>
        </div>
 
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
 
          {/* FILTER SIDEBAR */}
          <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm lg:col-span-1">
 
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#123524]">
                Filters
              </h2>
 
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-semibold text-[#6B8E23] hover:underline"
              >
                Clear All
              </button>
            </div>
 
            {/* CATEGORY FILTER */}
            <div className="mb-8">
              <h3 className="mb-4 font-bold text-[#123524]">
                Categories
              </h3>
 
              <div className="space-y-3">
                {categories.map((category) => (
                  <label
                    key={category}
                    className="flex cursor-pointer items-center gap-3 text-sm text-gray-700"
                  >
                    <input
                      type="radio"
                      name="category"
                      value={category}
                      checked={selectedCategory === category}
                      onChange={() =>
                        setSelectedCategory(category)
                      }
                      className="h-4 w-4 accent-[#123524]"
                    />
 
                    <span>{category}</span>
                  </label>
                ))}
              </div>
            </div>
 
            {/* PRICE FILTER */}
            <div>
              <h3 className="mb-4 font-bold text-[#123524]">
                Price Range
              </h3>
 
              <input
                type="range"
                min="0"
                max={MAX_PRICE}
                step="10"
                value={maxPrice}
                onChange={(e) =>
                  setMaxPrice(Number(e.target.value))
                }
                className="w-full accent-[#123524]"
                aria-label="Maximum product price"
              />
 
              <div className="mt-3 flex justify-between text-sm text-gray-600">
                <span>₹0</span>
                <span>₹{maxPrice}</span>
              </div>
            </div>
          </aside>
 
          {/* PRODUCT GRID */}
          <div className="lg:col-span-3">
 
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-[#123524]">
                Our Collection
              </h2>
 
              <p className="text-sm text-gray-600">
                {filteredProducts.length} Products Found
              </p>
            </div>
 
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
 
                {filteredProducts.map((product) => (
                  <article
                    key={product.id}
                    className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
 
                    {/* PRODUCT IMAGE */}
                    <div className="relative h-64 overflow-hidden bg-[#F3F0E8]">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                        className="object-contain p-5 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
 
                    {/* PRODUCT INFORMATION */}
                    <div className="p-5">
                      <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-[#6B8E23]">
                        {product.category}
                      </p>
 
                      <h3 className="mb-2 text-lg font-bold text-[#123524]">
                        {product.name}
                      </h3>
 
                      <p className="mb-5 min-h-12 text-sm leading-6 text-gray-500">
                        {product.description}
                      </p>
 
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-2xl font-bold text-[#123524]">
                          ₹{product.price}
                        </span>
 
                        <span className="rounded-full bg-[#EAF3E5] px-3 py-1 text-xs font-medium text-[#123524]">
                          BB Roots
                        </span>
                      </div>
 
                      <button
                        type="button"
                        disabled
                        className="mt-5 w-full cursor-not-allowed rounded-xl bg-[#123524] px-5 py-3 font-semibold text-white opacity-70"
                      >
                        Add to Cart (Coming Soon)
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl bg-white px-6 py-20 text-center shadow-sm">
                <h3 className="mb-3 text-2xl font-bold text-[#123524]">
                  No Products Found
                </h3>
 
                <p className="mb-6 text-gray-500">
                  Try changing your search or filter options.
                </p>
 
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-full bg-[#123524] px-6 py-3 font-semibold text-white"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

