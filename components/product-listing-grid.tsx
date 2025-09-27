import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';

// Example product data (replace with real API data)
const products = [
  {
    id: 1,
    name: 'Urban Tee',
    price: 499,
    image: '/assets/tshirt.jpg',
    wishlist: false,
  },
  {
    id: 2,
    name: 'Street Hoodie',
    price: 899,
    image: '/assets/hoodie.jpg',
    wishlist: true,
  },
  {
    id: 3,
    name: 'Baggy Fit Jeans',
    price: 1199,
    image: '/assets/baggy.jpg',
    wishlist: false,
  },
  {
    id: 4,
    name: 'Custom Print Tee',
    price: 799,
    image: '/assets/custom.jpg',
    wishlist: false,
  },
  // ...more products
];

const ProductListingGrid = () => {
  return (
    <section className="w-full py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">Latest Products</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {products.map((product) => (
            <motion.div
              key={product.id}
              className="group relative rounded-2xl overflow-hidden shadow-lg cursor-pointer flex flex-col bg-gray-50"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="w-full h-64 relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button className={`absolute top-4 right-4 p-2 rounded-full bg-white shadow-md ${product.wishlist ? 'text-pink-500' : 'text-gray-400'} hover:text-pink-500 transition`}>
                  <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                </button>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                <span className="text-xl font-semibold text-black mb-4">₹{product.price}</span>
                <Button className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 rounded-full transition">Add to Cart</Button>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Infinite scroll/load more button placeholder */}
        <div className="flex justify-center mt-10">
          <Button className="px-8 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition">Load More</Button>
        </div>
      </div>
    </section>
  );
}
export default ProductListingGrid;
