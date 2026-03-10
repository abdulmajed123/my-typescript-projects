"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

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

export default function ProductDetails() {
  const params = useParams();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    fetch("/data/products.json") // public folder থেকে fetch
      .then((res) => res.json())
      .then((data: Product[]) => {
        const p = data.find((item) => item.id === Number(params.id));
        setProduct(p || null);
      });
  }, [params.id]);

  if (!product) {
    return <h1 className="text-center py-20">Product Not Found</h1>;
  }

  return (
    <section className="py-20 bg-gray-100 min-h-screen">
      <div className="max-w-5xl mx-auto px-5 grid md:grid-cols-2 gap-10">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover rounded-lg"
        />

        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

          <p className="text-gray-600 mb-4">{product.description}</p>

          <p className="text-lg font-semibold mb-2">Price: {product.price}</p>

          <p className="mb-2">Category: {product.category}</p>

          <p className="mb-2">
            ⭐ {product.rating} ({product.reviews} reviews)
          </p>

          <p className="mb-4">
            {product.available ? "In Stock" : "Out of Stock"}
          </p>

          <button className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700">
            Add To Cart
          </button>
        </div>
      </div>
    </section>
  );
}
