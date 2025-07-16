import React from 'react';
import dynamic from 'next/dynamic';
import DownloadButton from '@/components/DownloadButton';
import WatchlistButton from '@/components/WatchlistButton';
import { notFound } from 'next/navigation';
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from 'next/link';
import { Metadata } from 'next';

const MediaPlayer = dynamic(() => import('@/components/MediaPlayer'), { ssr: false });

async function getSong(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/song/get`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch song');
  const songs = await res.json();
  return songs.find((s: any) => s.id === Number(id));
}

async function getRecommendations(currentId: number, genre: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/song/get`, { cache: 'no-store' });
  if (!res.ok) return [];
  const songs = await res.json();
  let recs = songs.filter((s: any) => s.id !== currentId && s.genre === genre);
  if (recs.length < 4) {
    const others = songs.filter((s: any) => s.id !== currentId && !recs.includes(s));
    recs = recs.concat(others.slice(0, 4 - recs.length));
  }
  return recs.slice(0, 4);
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const song = await getSong(params.id);
  if (!song) return {};
  return {
    title: song.title,
    description: song.artist ? `${song.title} by ${song.artist}` : song.title,
    openGraph: {
      title: song.title,
      description: song.artist ? `${song.title} by ${song.artist}` : song.title,
      type: 'music.song',
      url: `https://yourdomain.com/songs/${song.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: song.title,
      description: song.artist ? `${song.title} by ${song.artist}` : song.title,
    },
  };
}

export default async function SongDetail({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return redirect("/login");
  const song = await getSong(params.id);
  if (!song) return notFound();
  const recommendations = await getRecommendations(song.id, song.genre);
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'MusicRecording',
            name: song.title,
            byArtist: song.artist,
            genre: song.genre,
            datePublished: song.releaseDate,
            url: `https://yourdomain.com/songs/${song.id}`,
          }),
        }}
        key="song-jsonld"
      />
      <MediaPlayer src={song.audioUrl || ''} type="audio" title={song.title} />
      {song.downloadUrl && <div className="mt-6"><DownloadButton url={song.downloadUrl} fileName={song.title + '.mp3'} /></div>}
      <WatchlistButton id={song.id} type="song" title={song.title} />
      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="w-full max-w-3xl mt-12">
          <h3 className="text-2xl font-bold mb-4">You might also like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recommendations.map((rec: any) => (
              <Link key={rec.id} href={`/songs/${rec.id}`} className="block bg-white dark:bg-gray-800 rounded-lg shadow p-4 hover:scale-105 transition-transform">
                <div className="font-semibold text-lg mb-2">{rec.title}</div>
                <div className="text-xs text-gray-500">{rec.genre}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
} 