"use client";
import React, { useEffect, useState } from 'react';
import SkeletonLoader from '@/components/SkeletonLoader';

export default function Songs() {
  const [songs, setSongs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('/api/song/get')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch songs');
        return res.json();
      })
      .then(setSongs)
      .catch(() => setError('Failed to load songs.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <section className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Music Collection</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Discover our collection of original songs, soundtracks, and musical creations.
        </p>
      </section>
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {loading ? (
            <SkeletonLoader count={6} type="card" />
          ) : error ? (
            <div className="col-span-full text-center text-red-500">{error}</div>
          ) : songs.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 dark:text-gray-400">No songs found.</div>
          ) : (
            songs.map((song: any) => (
              <div key={song.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-4">
                  <svg className="w-12 h-12 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z"/>
                  </svg>
                </div>
                <h3 className="font-semibold text-lg mb-2">{song.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 text-center">{song.artist} {song.album ? `- ${song.album}` : ''}</p>
                <span className="text-xs text-red-600 dark:text-red-300 mb-4">{song.genre}</span>
                <button className="mt-auto bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded font-semibold transition">Play</button>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
} 