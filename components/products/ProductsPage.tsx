import Image from 'next/image';

const products = [
  {
    id: 1,
    title: "5G Smart Mobile Phone",
    price: 18999,
    image: "/Product/mobile-phone.jpg",
    tag: "Mobile",
    sale: true,
  },
  {
    id: 2,
    title: "Front Load Washing Machine",
    price: 32999,
    image: "/Product/washing-machine.jpg",
    tag: "Home Appliances",
    sale: true,
  },
 { id: 3, title: "Smart Fitness Watch", price: 4999, image: "/Product/smart-watch.jpg", tag: "Wearables", sale: true, },
  {
    id: 4,
    title: "Smart Electric Treadmill",
    price: 45999,
    image: "/Product/treadmill.jpg",
    tag: "Fitness Equipment",
    sale: true,
  },
  { id: 5, title: "Wireless Bluetooth Headphones", price: 2999, image: "/Product/headphones.jpg", tag: "Electronics", sale: true, },
  {
    id: 6,
    title: "Foldable Home Treadmill",
    price: 38999,
    image: "/Product/foldable-treadmill.jpg",
    tag: "Fitness Equipment",
    sale: true,
  },
  {
    id: 7,
    title: "High-Capacity Washing Machine (8kg)",
    price: 35999,
    image: "/Product/washing-machine-8kg.jpg",
    tag: "Home Appliances",
    sale: false,
  },
  { id: 8, title: "Wireless Mouse", price: 899, image: "/Product/mouse.jpg", tag: "Electronics", sale: false, },
];



export default function ProductsPage() {
  return (
    <section className="bg-[#f3f3f3] py-20">
      <div className="max-w-8xl mx-auto px-6">
        
        {/* HEADER */}
        <div className="mb-16 text-center bg-white rounded-3xl py-18 shadow-sm">
          <h1 className="text-4xl font-bold text-gray-900">
            Popular Products
          </h1>
          <p className="mt-4 text-gray-600 max-w-xl mx-auto">
Power Your Home
with Smart Electrical Appliances
          </p>
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
           {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition group"
            >
           
              <div className="flex justify-center">
                <Image
                  src={product.image}
                  alt={product.title}
                  width={300}
                  height={300}
                  className="rounded-xl shadow-md group-hover:scale-105 transition duration-300"
                />
              </div>

              {/* INFO */}
              <div className="mt-6 text-center">
                <h3 className="font-medium text-gray-900">
                  {product.title}
                </h3>
                <p className="mt-1 text-sm text-gray-600">
                  {product.price}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
