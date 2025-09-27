import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

const SpecialsBanner = () => {
  return (
    <section className="w-full py-6 bg-gradient-to-r from-blue-500 via-green-400 to-pink-500 text-white">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
        <motion.h2
          className="text-2xl md:text-3xl font-bold mb-4 md:mb-0"
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          Minimal Streetwear Drop: Limited Edition Now Live!
        </motion.h2>
  <Link href="/products?collection=minimal" className="px-6 py-3 rounded-full bg-black text-white font-bold text-lg shadow-lg hover:bg-gray-800 transition">Shop Collection</Link>
      </div>
    </section>
  );
}
export default SpecialsBanner;
