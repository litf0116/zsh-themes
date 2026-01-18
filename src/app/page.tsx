'use client';

import dynamic from 'next/dynamic';

const HomeContent = dynamic(() => import('@/components/home/HomeContent'), {
  ssr: false,
  loading: () => (
    <div className="animate-fade-in">
      <div className="h-96 bg-gray-100 animate-pulse"></div>
    </div>
  ),
});

export default function HomePage() {
  return <HomeContent />;
}
