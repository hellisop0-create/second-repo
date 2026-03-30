import products from "@/data/products.json";
import { notFound } from "next/navigation";

export default function ProductDetail({ params }) {
  const product = products.find((p) => p.id === params.id);

  if (!product) return notFound();

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 md:px-8 lg:px-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Product Images */}
        <div className="flex flex-col gap-4">
          <img
            src={product.image}
            alt={product.name}
            className="w-full rounded-xl object-cover shadow-lg"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-between">
          <div className="space-y-4">
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="text-gray-500">{product.category}</p>
            <p className="text-2xl font-semibold">${product.price}</p>
            <p className="text-gray-700">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis
              vestibulum ex eu nulla fermentum, sed bibendum velit tincidunt.
            </p>
          </div>

          {/* Size + Cart Button */}
          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <select className="border rounded-md px-3 py-2 w-full sm:w-32">
              <option>Size</option>
              <option>6</option>
              <option>7</option>
              <option>8</option>
              <option>9</option>
              <option>10</option>
            </select>

            <button className="bg-black text-white px-6 py-3 rounded-full font-semibold hover:bg-gray-800 transition">
              Add to Cart
            </button>
          </div>

          {/* Additional Info */}
          <div className="mt-6 text-sm text-gray-500">
            Free shipping on orders over $100. Easy returns within 14 days.
          </div>
        </div>
      </div>
    </div>
  );
}