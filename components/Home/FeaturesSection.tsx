'use client';

import {
  Truck,
  Zap,
  RotateCcw,
  Lock
} from 'lucide-react';

export default function FeaturesSection() {
  return (
    <section className="bg-gray-100 py-9">
      <div className="max-w-8xl mx-auto px-3">
        
        {/* OUTER CONTAINER */}
        <div className="bg-white rounded-3xl shadow-sm px-4 py-10">
          
          {/* HEADING */}
          <h2 className="text-center text-2xl md:text-3xl font-semibold text-gray-900 max-w-3xl mx-auto leading-snug">
            High-quality materials, customizable options, and fast shipping
            ensure every piece is as unique as your style.
          </h2>

          {/* FEATURES */}
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-gray-100 py-10 transition hover:shadow-md">
              <Truck className="w-8 h-8 text-gray-900" />
              <p className="text-gray-800 font-medium">
                Worldwide shipping
              </p>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-gray-100 py-10 transition hover:shadow-md">
              <Zap className="w-8 h-8 text-gray-900" />
              <p className="text-gray-800 font-medium">
                Fast shipping
              </p>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-gray-100 py-10 transition hover:shadow-md">
              <RotateCcw className="w-8 h-8 text-gray-900" />
              <p className="text-gray-800 font-medium">
                30 days returns
              </p>
            </div>

            {/* Card 4 */}
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl bg-gray-100 py-10 transition hover:shadow-md">
              <Lock className="w-8 h-8 text-gray-900" />
              <p className="text-gray-800 font-medium">
                Secure payments
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
