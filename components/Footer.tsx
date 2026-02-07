import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="border-t bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <h2 className="text-lg font-semibold">NexLoyd</h2>
            <p className="mt-3 text-sm text-gray-600 leading-relaxed">
Discover reliable, energy-efficient electrical appliances designed for modern living. Built for performance, safety, and everyday convenience.            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Shop</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="/shop" className="hover:text-black">All Prints</Link></li>
              <li><Link href="/collections/new" className="hover:text-black">New Arrivals</Link></li>
              <li><Link href="/collections/bestsellers" className="hover:text-black">Best Sellers</Link></li>
              <li><Link href="/collections/sale" className="hover:text-black">Sale</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Company</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="/about" className="hover:text-black">About Us</Link></li>
              <li><Link href="/contact-us" className="hover:text-black">Contact-Us</Link></li>
              <li><Link href="/careers" className="hover:text-black">Careers</Link></li>
            </ul>
          </div>

          {/* Service */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Service</h3>
            <ul className="space-y-3 text-sm text-gray-600">
              <li><Link href="/service" className="hover:text-black">Help Center</Link></li>
              <li><Link href="/shipping" className="hover:text-black">Shipping</Link></li>
              <li><Link href="/returns" className="hover:text-black">Returns</Link></li>
              <li><Link href="/contact" className="hover:text-black">Contact</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 border-t pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} NexLoyd. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;
