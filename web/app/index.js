import ProductCard from "@/components/product/ProductCard";
import products from "@/data/products.json";

export default function Home() {
  const featured = products.slice(0, 4);

  return (
    <div className="space-y-12">

      {/* 🔥 SALE BANNER */}
      <div className="bg-black text-white text-center py-2 text-sm tracking-wide">
        🔥 Summer Sale — Up to 40% OFF on selected sneakers
      </div>

      {/* 🎯 HERO SECTION */}
      <section className="relative h-[70vh] flex items-center justify-center bg-gray-100 overflow-hidden rounded-2xl">
        
        <img
          src="/images/hero.jpg"
          alt="Nike Banner"
          className="absolute w-full h-full object-cover opacity-90"
        />

        <div className="relative text-center text-white z-10">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            Step Into Style
          </h1>
          <p className="mt-4 text-lg opacity-90">
            Discover the latest Nike sneakers
          </p>

          <a
            href="/products"
            className="inline-block mt-6 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* 🧢 FEATURED PRODUCTS */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Featured Sneakers</h2>
          <a href="/products" className="text-sm underline">
            View All
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

    </div>
  );
}