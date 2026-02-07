'use client';

import Link from 'next/link';
import { Search, ShoppingCart, User } from 'lucide-react';

const Navbar = () => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="text-xl font-semibold tracking-tight">
            NexLoyd
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-700">
            <Link href="/" className="hover:text-black transition">Home</Link>
            <Link href="/Products" className="hover:text-black transition">Products</Link>
            <Link href="/about-us" className="hover:text-black transition">About</Link>
            <Link href="/service" className="hover:text-black transition">Service</Link>
            <Link href="/contact-us" className="hover:text-black transition">Contact-Us</Link>
          </nav>

          

        </div>
      </div>
    </header>
  );
};

export default Navbar;
