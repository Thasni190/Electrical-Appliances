import Image from "next/image";
import Link from "next/link";
import React from "react";

function ServiceHero() {
  return (
    <section className="relative h-[80vh] flex items-center justify-center text-white overflow-hidden">
      {/* Background Image */}
      <Image
        src="/Product/servicebg.jpg"
        alt="Electronics service background"
        fill
        priority
        className="object-cover"
      />

      {/* Black Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Premium Service & Support for Your Electronics
        </h1>

        <p className="text-lg md:text-xl text-gray-200 mb-8">
          From mobile phones to home appliances, we deliver reliable service
          solutions with expert care and genuine parts.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold hover:bg-gray-200 transition transform hover:-translate-y-1">
            Schedule Service
          </button>

        <Link href="/contact-us">
          <button className="border border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/20 transition transform hover:-translate-y-1">
            Contact Support
          </button>
        </Link>
        </div>
      </div>
    </section>
  );
}

export default ServiceHero;
