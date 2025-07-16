import React from 'react';
import dynamic from 'next/dynamic';
import DownloadButton from '@/components/DownloadButton';
import { notFound } from 'next/navigation';
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import Link from 'next/link';
import { Metadata } from 'next';

const Reader = dynamic(() => import('@/components/Reader'), { ssr: false });

async function getComic(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/comic/get`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch comic');
  const comics = await res.json();
  return comics.find((c: any) => c.id === Number(id));
}

async function getRecommendations(currentId: number, genre: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/comic/get`, { cache: 'no-store' });
  if (!res.ok) return [];
  const comics = await res.json();
  let recs = comics.filter((c: any) => c.id !== currentId && c.genre === genre);
  if (recs.length < 4) {
    const others = comics.filter((c: any) => c.id !== currentId && !recs.includes(c));
    recs = recs.concat(others.slice(0, 4 - recs.length));
  }
  return recs.slice(0, 4);
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const comic = await getComic(params.id);
  if (!comic) return {};
  return {
    title: comic.title,
    description: comic.description || `Read ${comic.title} and explore more comics on Creative Universe.`,
    openGraph: {
      title: comic.title,
      description: comic.description || '',
      type: 'book.comic',
      url: `https://yourdomain.com/comics/${comic.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: comic.title,
      description: comic.description || '',
    },
  };
}

export default async function ComicDetail({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return redirect("/login");
  const comic = await getComic(params.id);
  if (!comic) return notFound();
  const recommendations = await getRecommendations(comic.id, comic.genre);
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ComicIssue',
            name: comic.title,
            author: comic.author,
            genre: comic.genre,
            datePublished: comic.publishedAt,
            url: `https://yourdomain.com/comics/${comic.id}`,
          }),
        }}
        key="comic-jsonld"
      />
      <Reader title={comic.title} content={comic.description || ''} type="comic" />
      {comic.downloadUrl && <div className="mt-6"><DownloadButton url={comic.downloadUrl} fileName={comic.title + '.pdf'} /></div>}
      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="w-full max-w-3xl mt-12">
          <h3 className="text-2xl font-bold mb-4">You might also like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recommendations.map((rec: any) => (
              <Link key={rec.id} href={`/comics/${rec.id}`} className="block bg-white dark:bg-gray-800 rounded-lg shadow p-4 hover:scale-105 transition-transform">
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