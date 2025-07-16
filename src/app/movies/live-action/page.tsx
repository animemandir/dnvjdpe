"use client";
import React, { useEffect, useState } from 'react';
import SkeletonLoader from '@/components/SkeletonLoader';

export default function MoviesLiveAction() {
  const [movies, setMovies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('/api/movie/get')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch movies');
        return res.json();
      })
      .then(data => setMovies(data.filter((m: any) => m.type === 'LIVE_ACTION')))
      .catch(() => setError('Failed to load movies.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <section className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Live-Action Movies</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Experience our collection of live-action films—dramatic, thrilling, and unforgettable.
        </p>
      </section>
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {loading ? (
            <SkeletonLoader count={6} type="card" />
          ) : error ? (
            <div className="col-span-full text-center text-red-500">{error}</div>
          ) : movies.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 dark:text-gray-400">No live-action movies found.</div>
          ) : (
            movies.map((movie: any) => (
              <div key={movie.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
                <div className="w-28 h-20 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
                <h3 className="font-semibold text-lg mb-2">{movie.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 text-center">{movie.description || 'No description.'}</p>
                <span className="text-xs text-yellow-600 dark:text-yellow-300 mb-4">{movie.genre}</span>
                <button className="mt-auto bg-yellow-600 hover:bg-yellow-700 text-white px-3 py-1 rounded font-semibold transition">Details</button>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
} 