import React, { useState } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const product = {
  id: 1,
  name: 'Urban Tee',
  price: 499,
  images: ['/assets/tshirt.jpg', '/assets/tshirt2.jpg'],
  sizes: ['S', 'M', 'L', 'XL'],
  description: 'Premium cotton streetwear tee. Youthful, urban, playful yet premium.',
  details: '100% Cotton. Machine wash. Made in India.',
  reviews: [
    { user: 'Aman', rating: 5, comment: 'Great fit and print!' },
    { user: 'Priya', rating: 4, comment: 'Loved the vibe.' },
  ],
  shipping: 'Ships in 2-4 days. Free returns within 7 days.',
  sizeGuide: 'Refer to our size chart for the perfect fit.',
};

export function ProductPageLayout() {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [activeTab, setActiveTab] = useState('Details');

  return (
    <section className="w-full py-16 bg-white">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left: Gallery */}
        <div className="flex flex-col items-center">
          <div className="w-full h-96 relative mb-4">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover rounded-2xl shadow-lg cursor-zoom-in"
            />
          </div>
          <div className="flex gap-2">
            {product.images.map((img, idx) => (
              <button key={img} onClick={() => setSelectedImage(idx)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 ${selectedImage === idx ? 'border-blue-500' : 'border-transparent'} transition-all`}>
                <Image src={img} alt={product.name} fill className="object-cover" />
              </button>
            ))}
          </div>
        </div>
        {/* Right: Info */}
        <div className="flex flex-col justify-between">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
          <span className="text-2xl font-semibold text-black mb-4">₹{product.price}</span>
          <div className="mb-4">
            <span className="font-semibold">Size:</span>
            <div className="flex gap-2 mt-2">
              {product.sizes.map((size) => (
                <button key={size} onClick={() => setSelectedSize(size)} className={`px-4 py-2 rounded-full border font-bold ${selectedSize === size ? 'bg-blue-500 text-white' : 'bg-gray-100 text-black'} transition`}>
                  {size}
                </button>
              ))}
              <button className="ml-2 underline text-blue-500" title="Size Chart" onClick={() => setActiveTab('Size Guide')}>Size Chart</button>
            </div>
          </div>
          <div className="flex gap-4 mb-6">
            <Button className="bg-blue-500 hover:bg-blue-600 text-white font-bold px-6 py-3 rounded-full">Add to Cart</Button>
            <Button className="bg-green-400 hover:bg-green-500 text-white font-bold px-6 py-3 rounded-full">Buy Now</Button>
          </div>
          {/* Info Tabs */}
          <div className="mb-6">
            <div className="flex gap-4 border-b mb-2">
              {['Details', 'Reviews', 'Shipping & Returns', 'Size Guide'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`pb-2 font-semibold ${activeTab === tab ? 'border-b-2 border-blue-500 text-blue-500' : 'text-gray-500'} transition`}>{tab}</button>
              ))}
            </div>
            <div className="p-2">
              {activeTab === 'Details' && <p>{product.details}</p>}
              {activeTab === 'Reviews' && (
                <ul>
                  {product.reviews.map((r, i) => (
                    <li key={i} className="mb-2"><span className="font-bold">{r.user}:</span> {'★'.repeat(r.rating)} {r.comment}</li>
                  ))}
                </ul>
              )}
              {activeTab === 'Shipping & Returns' && <p>{product.shipping}</p>}
              {activeTab === 'Size Guide' && <p>{product.sizeGuide}</p>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
