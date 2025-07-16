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

async function getNovel(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/novel/get`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch novel');
  const novels = await res.json();
  return novels.find((n: any) => n.id === Number(id));
}

async function getRecommendations(currentId: number, genre: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/novel/get`, { cache: 'no-store' });
  if (!res.ok) return [];
  const novels = await res.json();
  let recs = novels.filter((n: any) => n.id !== currentId && n.genre === genre);
  if (recs.length < 4) {
    const others = novels.filter((n: any) => n.id !== currentId && !recs.includes(n));
    recs = recs.concat(others.slice(0, 4 - recs.length));
  }
  return recs.slice(0, 4);
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const novel = await getNovel(params.id);
  if (!novel) return {};
  return {
    title: novel.title,
    description: novel.description || `Read ${novel.title} and explore more novels on Creative Universe.`,
    openGraph: {
      title: novel.title,
      description: novel.description || '',
      type: 'book',
      url: `https://yourdomain.com/novels/${novel.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: novel.title,
      description: novel.description || '',
    },
  };
}

export default async function NovelDetail({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session) return redirect("/login");
  const novel = await getNovel(params.id);
  if (!novel) return notFound();
  const recommendations = await getRecommendations(novel.id, novel.genre);
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Book',
            name: novel.title,
            author: novel.author,
            genre: novel.genre,
            datePublished: novel.publishedAt,
            url: `https://yourdomain.com/novels/${novel.id}`,
          }),
        }}
        key="novel-jsonld"
      />
      <Reader title={novel.title} content={novel.description || ''} type="text" />
      {novel.downloadUrl && <div className="mt-6"><DownloadButton url={novel.downloadUrl} fileName={novel.title + '.pdf'} /></div>}
      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="w-full max-w-3xl mt-12">
          <h3 className="text-2xl font-bold mb-4">You might also like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recommendations.map((rec: any) => (
              <Link key={rec.id} href={`/novels/${rec.id}`} className="block bg-white dark:bg-gray-800 rounded-lg shadow p-4 hover:scale-105 transition-transform">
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