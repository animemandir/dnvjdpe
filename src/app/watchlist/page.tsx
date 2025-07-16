"use client";
import React, { useEffect, useState } from "react";

const TYPES = ["All", "movie", "series", "song"];

function getAllWatchlist() {
  const movie = JSON.parse(localStorage.getItem("watchlist_movie") || "[]");
  const series = JSON.parse(localStorage.getItem("watchlist_series") || "[]");
  const song = JSON.parse(localStorage.getItem("watchlist_song") || "[]");
  return { movie, series, song };
}

export default function WatchlistPage() {
  const [filter, setFilter] = useState("All");
  const [items, setItems] = useState<{ id: number; title: string; type: string }[]>([]);

  useEffect(() => {
    const { movie, series, song } = getAllWatchlist();
    let all = [
      ...movie.map((item: any) => ({ ...item, type: "movie" })),
      ...series.map((item: any) => ({ ...item, type: "series" })),
      ...song.map((item: any) => ({ ...item, type: "song" })),
    ];
    if (filter !== "All") all = all.filter((item) => item.type === filter);
    setItems(all);
  }, [filter]);

  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <section className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Your Watchlist</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">Movies, Series, and Songs you want to enjoy later.</p>
        <select
          className="px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 mb-4"
          value={filter}
          onChange={e => setFilter(e.target.value)}
        >
          {TYPES.map((type) => (
            <option key={type} value={type}>{type === "All" ? "All Types" : type.charAt(0).toUpperCase() + type.slice(1)}</option>
          ))}
        </select>
      </section>
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {items.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 dark:text-gray-400">Your watchlist is empty.</div>
          ) : (
            items.map((item) => (
              <div key={item.type + '-' + item.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <span className="text-xs text-blue-600 dark:text-blue-300 mb-2">{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</span>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
} 