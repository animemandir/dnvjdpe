import React, { useEffect, useState } from 'react';

type WatchlistButtonProps = {
  id: number;
  type: 'movie' | 'series' | 'song';
  title: string;
};

export default function WatchlistButton({ id, type, title }: WatchlistButtonProps) {
  const key = `watchlist_${type}`;
  const [inList, setInList] = useState(false);

  useEffect(() => {
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    setInList(list.some((item: any) => item.id === id));
  }, [id, key]);

  function toggleWatchlist() {
    const list = JSON.parse(localStorage.getItem(key) || '[]');
    if (inList) {
      const updated = list.filter((item: any) => item.id !== id);
      localStorage.setItem(key, JSON.stringify(updated));
      setInList(false);
    } else {
      const updated = [...list, { id, title }];
      localStorage.setItem(key, JSON.stringify(updated));
      setInList(true);
    }
  }

  return (
    <button
      onClick={toggleWatchlist}
      className={`mt-4 px-4 py-2 rounded font-semibold transition text-white ${inList ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'}`}
    >
      {inList ? `Remove from Watchlist` : `Add to Watchlist`}
    </button>
  );
} 