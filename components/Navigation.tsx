"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/contexts/CartContext";
import CartModal from "./CartModal";

export default function Navigation() {
  const { totalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur border-b border-zinc-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl sm:text-2xl font-bold text-white">
              Jessie's Tires Shop
            </Link>
            <div className="flex items-center gap-3 sm:gap-6">
              {/* Desktop links */}
              <Link
                href="#products"
                className="hidden md:inline-flex text-zinc-200 hover:text-blue-400 transition"
              >
                Products
              </Link>
              <Link
                href="#about"
                className="hidden md:inline-flex text-zinc-200 hover:text-blue-400 transition"
              >
                About
              </Link>
              <Link
                href="#appointments"
                className="hidden md:inline-flex text-zinc-200 hover:text-blue-400 transition"
              >
                Book Appointment
              </Link>

              {/* Mobile menu button */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((v) => !v)}
                className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-zinc-800 text-zinc-200 hover:text-white hover:border-zinc-700 transition"
                aria-label="Open menu"
                aria-expanded={isMobileMenuOpen}
              >
                ☰
              </button>

              <button
                onClick={() => setIsCartOpen((v) => !v)}
                className="relative text-zinc-200 hover:text-blue-400 transition cursor-pointer"
                aria-label="Open cart"
              >
                <span className="md:hidden">🛒</span>
                <span className="hidden md:inline">🛒 Cart</span>
                {totalItems > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Mobile dropdown menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden mt-4 border-t border-zinc-800 pt-4">
              <div className="flex flex-col gap-3">
                <Link
                  href="#products"
                  className="text-zinc-200 hover:text-blue-400 transition"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Products
                </Link>
                <Link
                  href="#about"
                  className="text-zinc-200 hover:text-blue-400 transition"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  href="#appointments"
                  className="text-zinc-200 hover:text-blue-400 transition"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Book Appointment
                </Link>
              </div>
            </div>
          )}
        </div>
      </nav>
      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}
