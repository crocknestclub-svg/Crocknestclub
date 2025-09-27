import React from 'react';
const CategoryShowcase = React.lazy(() => import('../category-showcase'));
export default function CategoryShowcaseLazy() {
  return (
    <React.Suspense fallback={null}>
      <CategoryShowcase />
    </React.Suspense>
  );
}
