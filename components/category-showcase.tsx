import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const categories = [
  {
    name: 'T-Shirts',
    image: '/assets/tshirt.jpg',
    href: '/products?category=tshirts',
    accent: 'bg-blue-500',
  },
  {
    name: 'Hoodies',
    image: '/assets/hoodie.jpg',
    href: '/products?category=hoodies',
    accent: 'bg-green-400',
  },
  {
    name: 'Baggy Fit',
    image: '/assets/baggy.jpg',
    href: '/products?category=baggy',
    accent: 'bg-yellow-400',
  },
  {
    name: 'Custom Orders',
    image: '/assets/custom.jpg',
    href: '/customs',
    accent: 'bg-pink-500',
  },
];

const CategoryShowcase = () => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Shop by Category</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <motion.a
              key={cat.name}
              href={cat.href}
              className={`group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer flex flex-col items-center justify-center aspect-[4/5] bg-gray-50 transition-transform`}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-full h-64 relative">
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <div className={`absolute bottom-0 left-0 right-0 p-4 ${cat.accent} bg-opacity-90 text-white text-xl font-bold text-center transition-all group-hover:bg-opacity-100`}>{cat.name}</div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="px-6 py-2 rounded-full bg-black bg-opacity-80 text-white font-semibold text-lg shadow-lg">Shop Now</span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
export default CategoryShowcase;
