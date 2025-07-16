import React from 'react';
import dynamic from 'next/dynamic';
import DownloadButton from '@/components/DownloadButton';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';

const MediaPlayer = dynamic(() => import('@/components/MediaPlayer'), { ssr: false });

async function getMovie(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/movie/get`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch movie');
  const movies = await res.json();
  return movies.find((m: any) => m.id === Number(id));
}

async function getRecommendations(currentId: number, genre: string, type: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/movie/get`, { cache: 'no-store' });
  if (!res.ok) return [];
  const movies = await res.json();
  // Exclude current movie, match genre/type, fallback to random
  let recs = movies.filter((m: any) => m.id !== currentId && (m.genre === genre || m.type === type));
  if (recs.length < 4) {
    const others = movies.filter((m: any) => m.id !== currentId && !recs.includes(m));
    recs = recs.concat(others.slice(0, 4 - recs.length));
  }
  return recs.slice(0, 4);
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const movie = await getMovie(params.id);
  if (!movie) return {};
  return {
    title: movie.title,
    description: movie.description || `Watch ${movie.title} and explore more movies on Creative Universe.`,
    openGraph: {
      title: movie.title,
      description: movie.description || '',
      type: 'video.movie',
      url: `https://yourdomain.com/movies/${movie.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: movie.title,
      description: movie.description || '',
    },
  };
}

export default async function MovieDetail({ params }: { params: { id: string } }) {
  const movie = await getMovie(params.id);
  if (!movie) return notFound();
  const recommendations = await getRecommendations(movie.id, movie.genre, movie.type);
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Movie',
            name: movie.title,
            description: movie.description,
            genre: movie.genre,
            datePublished: movie.releaseDate,
            url: `https://yourdomain.com/movies/${movie.id}`,
          }),
        }}
        key="movie-jsonld"
      />
      <MediaPlayer src={movie.videoUrl || ''} type="video" title={movie.title} />
      {movie.downloadUrl && <div className="mt-6"><DownloadButton url={movie.downloadUrl} fileName={movie.title + '.mp4'} /></div>}
      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="w-full max-w-3xl mt-12">
          <h3 className="text-2xl font-bold mb-4">You might also like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recommendations.map((rec: any) => (
              <Link key={rec.id} href={`/movies/${rec.id}`} className="block bg-white dark:bg-gray-800 rounded-lg shadow p-4 hover:scale-105 transition-transform">
                <div className="font-semibold text-lg mb-2">{rec.title}</div>
                <div className="text-xs text-gray-500">{rec.genre} | {rec.type}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
} 