import React from 'react';
import Image from 'next/image';

const instagramPosts = [
  '/assets/insta1.jpg',
  '/assets/insta2.jpg',
  '/assets/insta3.jpg',
  '/assets/insta4.jpg',
];

const InstagramFeed = () => {
  return (
    <section className="w-full py-12 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-center mb-8">#Crocknestclub on Instagram</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramPosts.map((img, idx) => (
            <div key={idx} className="aspect-square rounded-xl overflow-hidden shadow-lg">
              <Image src={img} alt={`Instagram post ${idx + 1}`} fill className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default InstagramFeed;
