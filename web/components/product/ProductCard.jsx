"use client";

import Link from "next/link";

export default function ProductCard({ product }) {
  return (
    <div className="group border rounded-xl overflow-hidden hover:shadow-lg transition duration-300">

      {/* Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-60 object-cover group-hover:scale-105 transition duration-300"
        />

        {/* Hover Cart Button */}
        <button className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-2 rounded-full text-sm opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300">
          Add to Cart
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="text-sm font-semibold">{product.name}</h3>
        <p className="text-gray-500 text-sm">{product.category}</p>

        <div className="mt-2 flex justify-between items-center">
          <span className="font-bold">${product.price}</span>
          <Link href={`/products/${product.id}`} className="text-sm underline">
            View
          </Link>
        </div>
      </div>
    </div>
  );
}