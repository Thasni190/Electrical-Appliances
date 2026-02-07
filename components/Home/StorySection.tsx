'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function StorySection() {
  return (
    <section className="relative bg-gradient-to-b from-gray-100 to-white py-28 overflow-hidden">
      
      {/* Decorative Blur Background */}
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-blue-200/40 rounded-full blur-3xl" />
      <div className="absolute bottom-0 -right-20 w-96 h-96 bg-blue-300/30 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="max-w-xl"
          >
            {/* Section Badge */}
            <span className="inline-block mb-4 rounded-full bg-blue-100 px-4 py-1 text-sm font-medium text-blue-700">
              Electric Applicants
            </span>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
              Powering Electric Careers <br />
              With Smart Digital Solutions
            </h2>

            {/* Description */}
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Electric Applicants is a modern e-commerce style platform offering
              professional services, tools, and digital solutions designed
              exclusively for electricians and electrical businesses. From
              verified opportunities to premium service packages, we help you
              grow faster and smarter.
            </p>

            {/* Features */}
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="text-blue-600 w-5 h-5" />
                <span>Premium electrician service packages</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="text-blue-600 w-5 h-5" />
                <span>Verified opportunities & business connections</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <CheckCircle className="text-blue-600 w-5 h-5" />
                <span>Simple checkout & fast onboarding</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-12 flex flex-wrap gap-4">
              <Link href="/Products">
                <button className="rounded-full bg-blue-600 px-10 py-4 text-white font-medium hover:bg-blue-700 transition shadow-lg hover:shadow-xl">
                  Explore Services
                </button>
              </Link>

              {/* <Link href="/pricing">
                <button className="rounded-full border border-gray-300 px-10 py-4 font-medium text-gray-800 hover:bg-gray-100 transition">
                  View Plans
                </button>
              </Link> */}
            </div>
          </motion.div>

          {/* RIGHT IMAGE */}
          <motion.div
            initial={{ opacity: 0, x: 60, scale: 0.95 }}
            whileInView={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            viewport={{ once: true }}
            className="relative w-full h-[420px] md:h-[520px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              src="/img/home_image.jpg"
              alt="Electric Applicants services for electricians"
              fill
              priority
              className="object-cover scale-105"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-transparent" />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
