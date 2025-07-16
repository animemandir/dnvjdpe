import React from 'react';
import dynamic from 'next/dynamic';
import DownloadButton from '@/components/DownloadButton';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';

const MediaPlayer = dynamic(() => import('@/components/MediaPlayer'), { ssr: false });

async function getSeries(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/series/get`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch series');
  const series = await res.json();
  return series.find((s: any) => s.id === Number(id));
}

async function getRecommendations(currentId: number, genre: string, type: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/series/get`, { cache: 'no-store' });
  if (!res.ok) return [];
  const series = await res.json();
  let recs = series.filter((s: any) => s.id !== currentId && (s.genre === genre || s.type === type));
  if (recs.length < 4) {
    const others = series.filter((s: any) => s.id !== currentId && !recs.includes(s));
    recs = recs.concat(others.slice(0, 4 - recs.length));
  }
  return recs.slice(0, 4);
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const series = await getSeries(params.id);
  if (!series) return {};
  return {
    title: series.title,
    description: series.description || `Watch ${series.title} and explore more series on Creative Universe.`,
    openGraph: {
      title: series.title,
      description: series.description || '',
      type: 'video.tv_show',
      url: `https://yourdomain.com/series/${series.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: series.title,
      description: series.description || '',
    },
  };
}

export default async function SeriesDetail({ params }: { params: { id: string } }) {
  const series = await getSeries(params.id);
  if (!series) return notFound();
  const recommendations = await getRecommendations(series.id, series.genre, series.type);
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'TVSeries',
            name: series.title,
            description: series.description,
            genre: series.genre,
            datePublished: series.releaseDate,
            url: `https://yourdomain.com/series/${series.id}`,
          }),
        }}
        key="series-jsonld"
      />
      <MediaPlayer src={series.videoUrl || ''} type="video" title={series.title} />
      {series.downloadUrl && <div className="mt-6"><DownloadButton url={series.downloadUrl} fileName={series.title + '.mp4'} /></div>}
      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="w-full max-w-3xl mt-12">
          <h3 className="text-2xl font-bold mb-4">You might also like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recommendations.map((rec: any) => (
              <Link key={rec.id} href={`/series/${rec.id}`} className="block bg-white dark:bg-gray-800 rounded-lg shadow p-4 hover:scale-105 transition-transform">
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