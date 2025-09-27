import React from 'react';
const SpecialsBanner = React.lazy(() => import('../specials-banner'));
export default function SpecialsBannerLazy() {
  return (
    <React.Suspense fallback={null}>
      <SpecialsBanner />
    </React.Suspense>
  );
}
