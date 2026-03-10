"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

type Product = {
  id: number;
  name: string;
  description: string;
  image: string;
  price: string;
  category: string;
  rating: number;
  reviews: number;
  available: boolean;
};

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("/data/products.json")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-5">
        <h2 className="text-3xl font-bold text-center mb-12">Our Products</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {products.slice(0, 6).map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition flex flex-col"
            >
              {/* image */}
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-40 object-cover"
                />

                <span className="absolute top-2 left-2 bg-blue-600 text-white text-xs px-2 py-1 rounded">
                  {product.category}
                </span>
              </div>

              {/* content */}
              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-md font-bold mb-1">{product.name}</h3>

                <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex justify-between text-sm mb-2">
                  <span className="text-yellow-500">⭐ {product.rating}</span>

                  <span className="text-gray-500">
                    {product.reviews} reviews
                  </span>
                </div>

                <div className="flex justify-between items-center mb-3">
                  <p className="text-blue-600 font-bold">{product.price}</p>

                  <p
                    className={`text-xs font-semibold ${
                      product.available ? "text-green-600" : "text-red-500"
                    }`}
                  >
                    {product.available ? "In Stock" : "Out of Stock"}
                  </p>
                </div>

                {/* button */}
                <Link
                  href={`/allProducts/${product.id}`}
                  className="mt-auto block w-full text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
