'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <section className="bg-[#f3f3f3] py-20">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-stretch">
          
          {/* LEFT CONTENT */}
          <div className="bg-white rounded-3xl p-12 shadow-sm flex flex-col justify-center">
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Powering Smarter <br />
              Everyday Living
            </h1>

            <p className="mt-6 text-gray-600 leading-relaxed max-w-md">
              We are an electrical appliances e-commerce brand committed to
              delivering reliable, energy-efficient, and modern solutions for
              homes and businesses. Our products are designed to make everyday
              life easier, safer, and more comfortable.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed max-w-md">
              From essential home appliances to advanced electrical solutions,
              every item in our collection is carefully sourced and tested to
              ensure quality, durability, and long-term performance you can
              trust.
            </p>

            <div className="mt-10">
              <Link href="/Products">
                <button className="rounded-full bg-blue-600 px-10 py-4 text-white font-medium hover:bg-blue-700 transition shadow-md">
                  Explore Our Products
                </button>
              </Link>
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative rounded-3xl overflow-hidden shadow-sm min-h-[420px]">
            <Image
              src="/product/about.avif"
              alt="Electrical appliances for modern homes"
              fill
              className="object-cover"
              priority
            />
          </div>

        </div>

      </div>
    </section>
  );
}
