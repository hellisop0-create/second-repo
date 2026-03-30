"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="w-full border-b bg-white sticky top-0 z-50">
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          NIKE
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="/products">Shop</Link>
          <Link href="/products?category=men">Men</Link>
          <Link href="/products?category=women">Women</Link>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          <Link href="/cart">🛒</Link>

          {/* Mobile Toggle */}
          <button
            className="md:hidden text-xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-4 text-sm">
          <Link href="/products" onClick={() => setMenuOpen(false)}>
            Shop
          </Link>
          <Link href="/products?category=men" onClick={() => setMenuOpen(false)}>
            Men
          </Link>
          <Link href="/products?category=women" onClick={() => setMenuOpen(false)}>
            Women
          </Link>
        </div>
      )}
    </nav>
  );
}