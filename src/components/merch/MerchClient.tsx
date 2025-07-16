"use client";
import React, { useState, useEffect } from 'react';
import SkeletonLoader from '@/components/SkeletonLoader';
import Link from 'next/link';

function MerchJsonLd({ merch }: { merch: any[] }) {
  if (!merch || merch.length === 0) return null;
  const products = merch.map(item => ({
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: item.name,
    description: item.description || '',
    offers: {
      '@type': 'Offer',
      price: item.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    url: `https://yourdomain.com/merch/${item.id}`,
  }));
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(products.length === 1 ? products[0] : products) }}
      key="merch-jsonld"
    />
  );
}

export default function MerchClient() {
  const [merch, setMerch] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('/api/merch/get')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch merch');
        return res.json();
      })
      .then(setMerch)
      .catch(() => setError('Failed to load merch.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <MerchJsonLd merch={merch} />
      <section className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Shop Merch</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Discover exclusive merchandise inspired by our stories, characters, and worlds.
        </p>
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded font-semibold transition">Shop Now</button>
      </section>
      {/* Product Grid */}
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {loading ? (
            <SkeletonLoader count={6} type="card" />
          ) : error ? (
            <div className="col-span-full text-center text-red-500">{error}</div>
          ) : merch.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 dark:text-gray-400">No products found.</div>
          ) : (
            merch.map((item: any) => (
              <Link key={item.id} href={`/merch/${item.id}`} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center hover:scale-105 transition-transform">
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
                <h3 className="font-semibold text-lg mb-2">{item.name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 text-center">{item.description || 'No description.'}</p>
                <span className="text-xs text-green-600 dark:text-green-300 mb-4">${item.price}</span>
                <span className="mt-auto text-xs text-blue-600">View Details</span>
              </Link>
            ))
          )}
        </div>
      </section>
    </main>
  );
} 