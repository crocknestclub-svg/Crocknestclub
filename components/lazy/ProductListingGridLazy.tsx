import React from 'react';
const ProductListingGrid = React.lazy(() => import('../product-listing-grid'));
export default function ProductListingGridLazy() {
  return (
    <React.Suspense fallback={null}>
      <ProductListingGrid />
    </React.Suspense>
  );
}
