'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

const HomeHero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      
      {/* BACKGROUND IMAGE */}
      <Image
        src="/img/hero_img.jpg"
        alt="Modern electrical appliances for home"
        fill
        priority
        className="object-cover"
      />

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      {/* CONTENT */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 max-w-3xl px-6 text-center text-white"
      >
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Power Your Home <br />
          with Smart Electrical Appliances
        </h1>

        <p className="mt-6 text-gray-200 max-w-xl mx-auto leading-relaxed">
          Discover reliable, energy-efficient electrical appliances designed
          for modern living. Built for performance, safety, and everyday
          convenience.
        </p>

        <div className="mt-10 flex justify-center gap-4">
          <Link href="/Products">
            <button className="rounded-full bg-blue-600 px-10 py-4 font-medium text-white hover:bg-blue-700 transition shadow-lg">
              Shop Appliances
            </button>
          </Link>

          <Link href="/about-us">
            <button className="rounded-full border border-white/40 px-10 py-4 font-medium text-white hover:bg-white/10 transition">
              Learn More
            </button>
          </Link>
        </div>
      </motion.div>
    </section>
  );
};

export default HomeHero;
