import React from 'react';
import { motion } from 'framer-motion';
import { Carousel } from '@/components/Carousel';

const HeroSection = () => {
  return (
    <section className="w-full bg-white relative overflow-hidden">
      {/* Carousel of bold product photography */}
      <div className="w-full h-[480px] md:h-[600px] lg:h-[700px]">
        <Carousel />
        {/* Overlay CTA */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
          <motion.h1
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-black mb-6 text-center drop-shadow-lg"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            Fresh Prints. Fresh Vibes.
          </motion.h1>
          <div className="flex gap-4 mb-4">
            <a href="/men" className="px-6 py-3 rounded-full bg-blue-500 text-white font-bold text-lg shadow-lg hover:bg-blue-600 transition">Shop Men</a>
            <a href="/women" className="px-6 py-3 rounded-full bg-green-400 text-white font-bold text-lg shadow-lg hover:bg-green-500 transition">Shop Women</a>
          </div>
          <span className="bg-black text-white px-4 py-2 rounded-full font-semibold text-base shadow-md">Starting at ₹499</span>
        </div>
      </div>
    </section>
  );
}
export default HeroSection;
