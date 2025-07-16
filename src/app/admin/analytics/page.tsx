"use client";
import React, { useEffect, useState } from 'react';

const METRICS = [
  { key: 'user', label: 'Users' },
  { key: 'blog', label: 'Blogs' },
  { key: 'merch', label: 'Merch' },
  { key: 'movie', label: 'Movies' },
  { key: 'series', label: 'Series' },
  { key: 'game', label: 'Games' },
  { key: 'song', label: 'Songs' },
  { key: 'comic', label: 'Comics' },
  { key: 'novel', label: 'Novels' },
];

// Mock data for charts and tables
const MOCK_TOP_CONTENT = [
  { type: 'Movies', items: [
    { title: 'Epic Adventure', count: 120 },
    { title: 'Space Quest', count: 98 },
    { title: 'Mystery Night', count: 87 },
    { title: 'Comedy Hour', count: 75 },
    { title: 'Romantic Escape', count: 60 },
  ] },
  { type: 'Songs', items: [
    { title: 'Dreamscape', count: 210 },
    { title: 'Nightfall', count: 180 },
    { title: 'Sunrise', count: 150 },
    { title: 'Chill Vibes', count: 120 },
    { title: 'Epic Anthem', count: 100 },
  ] },
];
const MOCK_USER_ACTIVITY = [
  { user: 'alice@example.com', action: 'Signed up', date: '2024-06-01' },
  { user: 'bob@example.com', action: 'Added to wishlist', date: '2024-06-01' },
  { user: 'carol@example.com', action: 'Watched a movie', date: '2024-05-31' },
  { user: 'dave@example.com', action: 'Subscribed', date: '2024-05-30' },
];
const MOCK_BREAKDOWN = [
  { label: 'Movies', value: 120 },
  { label: 'Series', value: 80 },
  { label: 'Songs', value: 210 },
  { label: 'Comics', value: 60 },
  { label: 'Novels', value: 40 },
];

export default function AdminAnalytics() {
  const [counts, setCounts] = useState<{ [key: string]: number }>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    Promise.all(
      METRICS.map(m =>
        fetch(`/api/${m.key}/get`)
          .then(res => res.ok ? res.json() : [])
          .then(data => ({ key: m.key, count: Array.isArray(data) ? data.length : 0 }))
          .catch(() => ({ key: m.key, count: 0 }))
      )
    )
      .then(results => {
        const obj: { [key: string]: number } = {};
        results.forEach(r => { obj[r.key] = r.count; });
        setCounts(obj);
      })
      .catch(() => setError('Failed to load analytics.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Analytics</h1>
      {loading ? (
        <div>Loading analytics...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-10">
            {METRICS.map(m => (
              <div key={m.key} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
                <span className="text-4xl font-extrabold mb-2 text-blue-600 dark:text-blue-400">{counts[m.key] ?? 0}</span>
                <span className="text-lg font-semibold text-gray-700 dark:text-gray-200">{m.label}</span>
              </div>
            ))}
          </div>
          {/* Content Breakdown Pie Chart (mock) */}
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-4">Content Breakdown</h2>
            <svg width="220" height="120" viewBox="0 0 220 120">
              {/* Simple pie chart slices (mock, not accurate) */}
              <circle cx="60" cy="60" r="50" fill="#3b82f6" stroke="#fff" strokeWidth="2" />
              <path d="M60,60 L60,10 A50,50 0 0,1 108,25 Z" fill="#10b981" />
              <path d="M60,60 L108,25 A50,50 0 0,1 90,100 Z" fill="#f59e42" />
              <path d="M60,60 L90,100 A50,50 0 0,1 30,90 Z" fill="#a78bfa" />
              <path d="M60,60 L30,90 A50,50 0 0,1 60,10 Z" fill="#f43f5e" />
              {/* Legend */}
              <rect x="130" y="20" width="12" height="12" fill="#3b82f6" />
              <text x="150" y="30" fontSize="12">Movies</text>
              <rect x="130" y="40" width="12" height="12" fill="#10b981" />
              <text x="150" y="50" fontSize="12">Series</text>
              <rect x="130" y="60" width="12" height="12" fill="#f59e42" />
              <text x="150" y="70" fontSize="12">Songs</text>
              <rect x="130" y="80" width="12" height="12" fill="#a78bfa" />
              <text x="150" y="90" fontSize="12">Comics</text>
              <rect x="130" y="100" width="12" height="12" fill="#f43f5e" />
              <text x="150" y="110" fontSize="12">Novels</text>
            </svg>
          </div>
          {/* Top Content Tables */}
          <div className="mb-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {MOCK_TOP_CONTENT.map(section => (
              <div key={section.type} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h2 className="text-xl font-bold mb-4">Top {section.type}</h2>
                <table className="w-full text-left">
                  <thead>
                    <tr><th>Title</th><th>Views</th></tr>
                  </thead>
                  <tbody>
                    {section.items.map(item => (
                      <tr key={item.title}>
                        <td className="py-1 pr-4">{item.title}</td>
                        <td className="py-1">{item.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
          {/* Recent User Activity */}
          <div className="mb-10">
            <h2 className="text-xl font-bold mb-4">Recent User Activity</h2>
            <table className="w-full text-left">
              <thead>
                <tr><th>User</th><th>Action</th><th>Date</th></tr>
              </thead>
              <tbody>
                {MOCK_USER_ACTIVITY.map((a, i) => (
                  <tr key={i}>
                    <td className="py-1 pr-4">{a.user}</td>
                    <td className="py-1 pr-4">{a.action}</td>
                    <td className="py-1">{a.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
} 