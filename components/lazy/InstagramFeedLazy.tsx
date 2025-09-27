import React from 'react';
const InstagramFeed = React.lazy(() => import('../instagram-feed'));
export default function InstagramFeedLazy() {
  return (
    <React.Suspense fallback={null}>
      <InstagramFeed />
    </React.Suspense>
  );
}
