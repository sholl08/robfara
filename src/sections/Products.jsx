import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";

function Products() {
  const [category, setCategory] = useState("Semua");

  const filteredProducts =
    category === "Semua"
      ? products
      : products.filter(
          (product) => product.category === category
        );

  return (
    <section
      id="products"
      className="py-20 bg-[#FFF8E7]"
    >
      <div className="max-w-7xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-[#4E342E]">
          Produk Kami
        </h2>

        <p className="text-center text-gray-600 mt-3">
          Pilihan kue terbaik untuk keluarga Anda.
        </p>

        {/* Filter */}
        <div className="flex justify-center gap-4 mt-8 flex-wrap">

          <button
            onClick={() => setCategory("Semua")}
            className={`px-5 py-2 rounded-full ${
              category === "Semua"
                ? "bg-[#8B5E3C] text-white"
                : "bg-white"
            }`}
          >
            Semua
          </button>

          <button
            onClick={() => setCategory("Kue Kering")}
            className={`px-5 py-2 rounded-full ${
              category === "Kue Kering"
                ? "bg-[#8B5E3C] text-white"
                : "bg-white"
            }`}
          >
            Kue Kering
          </button>

          <button
            onClick={() => setCategory("Kue Basah")}
            className={`px-5 py-2 rounded-full ${
              category === "Kue Basah"
                ? "bg-[#8B5E3C] text-white"
                : "bg-white"
            }`}
          >
            Kue Basah
          </button>

        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Products;