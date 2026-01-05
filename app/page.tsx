import Image from "next/image";
import Navigation from "@/components/Navigation";
import ProductCard from "@/components/ProductCard";
import About from "@/components/About";
import Appointments from "@/components/Appointments";
import { products } from "@/data/products";

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-zinc-100">
      <Navigation />

      {/* Hero Section */}
      <section
        className="relative py-20 min-h-[500px] flex items-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/images/shop.jpg)" }}
      >
        <div className="absolute inset-0 bg-black/35" />
        <div className="container mx-auto px-4 text-center relative z-10 text-white">
          <h1 className="text-5xl font-bold mb-4">
            Welcome to Jessie's Tires Sales
          </h1>
          <p className="text-xl mb-8">
            Quality tires for every vehicle. Every budget. Every journey.
          </p>
          <a
            href="#products"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
          >
            Shop Tires
          </a>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">
            Our Tire Collection
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <About />

      {/* Appointments Section */}
      <Appointments />

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-lg font-semibold mb-2">Jessie's Tires Sales</p>
          <p className="text-gray-400">
            Quality tires. Trusted service. Since 2010.
          </p>
          <p className="text-gray-400 mt-4 text-sm">
            &copy; {new Date().getFullYear()} Jessie's Tires Sales. All rights
            reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
