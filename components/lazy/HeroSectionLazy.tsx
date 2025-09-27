import React from 'react';
const HeroSection = React.lazy(() => import('../hero-section'));
export default function HeroSectionLazy() {
  return (
    <React.Suspense fallback={null}>
      <HeroSection />
    </React.Suspense>
  );
}
