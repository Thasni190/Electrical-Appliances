'use client';

import Image from 'next/image';
import Link from 'next/link';

export default function OurStory() {
  return (
    <section className="bg-[#f3f3f3] py-24">
      <div className="max-w-7xl mx-auto px-6 space-y-24">

        {/* HERO STORY */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* TEXT */}
          <div className="bg-white rounded-3xl p-14 shadow-sm">
            <span className="inline-block mb-6 rounded-full bg-gray-100 px-4 py-1 text-sm text-gray-700">
              Our Story
            </span>

            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Powering Reliable <br />
              Everyday Living
            </h1>

            <p className="mt-6 text-gray-600 leading-relaxed max-w-md">
              Our journey began with a clear purpose — to make high-quality
              electrical appliances easily accessible for modern homes and
              businesses. We believe technology should simplify life, not
              complicate it.
            </p>

            <p className="mt-4 text-gray-600 leading-relaxed max-w-md">
              From essential home appliances to advanced electrical solutions,
              we focus on performance, safety, and energy efficiency—ensuring
              every product delivers value you can depend on every day.
            </p>

            <div className="mt-10">
              <Link href="/Products">
                <button className="rounded-full bg-blue-600 px-10 py-4 text-white font-medium hover:bg-blue-700 transition shadow-md">
                  Explore Our Products
                </button>
              </Link>
            </div>
          </div>

          {/* IMAGE */}
          <div className="relative h-[460px] rounded-3xl overflow-hidden shadow-sm">
            <Image
              src="/product/about.avif"
              alt="Electrical appliances for modern homes"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        {/* VALUES */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
            <h3 className="text-xl font-semibold text-gray-900">
              Smart Engineering
            </h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              Our appliances are designed with modern technology to deliver
              efficiency, safety, and consistent performance.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
            <h3 className="text-xl font-semibold text-gray-900">
              Quality & Safety
            </h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              Each product undergoes strict quality checks to meet industry
              standards and ensure long-term reliability.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm text-center">
            <h3 className="text-xl font-semibold text-gray-900">
              Customer Focused
            </h3>
            <p className="mt-3 text-gray-600 text-sm leading-relaxed">
              We design and curate our products around real customer needs,
              offering solutions that fit everyday lifestyles.
            </p>
          </div>

        </div>

        {/* CTA STRIP */}
        <div className="bg-blue-600 rounded-3xl px-10 py-16 text-center text-white shadow-lg">
          <h2 className="text-3xl font-bold">
            Upgrade Your Home with Smarter Appliances
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-blue-100">
            Discover dependable electrical solutions built for comfort,
            efficiency, and long-lasting performance.
          </p>

          <div className="mt-8">
            <Link href="/Products">
              <button className="rounded-full bg-white px-10 py-4 text-blue-600 font-medium hover:bg-gray-100 transition">
                Buy Now
              </button>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
