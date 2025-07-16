import React from 'react';
import DownloadButton from '@/components/DownloadButton';

async function getGames() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/game/get`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch games');
  return res.json();
}

export default async function DownloadPage() {
  const games = await getGames();
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <section className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Download Games</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Download your favorite games and play offline anytime!
        </p>
      </section>
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {games.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 dark:text-gray-400">No games available for download.</div>
          ) : (
            games.map((game: any) => (
              <div key={game.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
                <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
                <h3 className="font-semibold text-lg mb-2">{game.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2 text-center">{game.description || 'No description.'}</p>
                <DownloadButton url={game.downloadUrl || '#'} label="Download" />
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
} 