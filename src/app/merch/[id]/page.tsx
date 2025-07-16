import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';

async function getMerch(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/merch/get`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch merch');
  const merch = await res.json();
  return merch.find((m: any) => m.id === Number(id));
}

async function getRecommendations(currentId: number) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/merch/get`, { cache: 'no-store' });
  if (!res.ok) return [];
  const merch = await res.json();
  let recs = merch.filter((m: any) => m.id !== currentId);
  return recs.slice(0, 4);
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const merch = await getMerch(params.id);
  if (!merch) return {};
  return {
    title: merch.name,
    description: merch.description || `Check out ${merch.name} and more exclusive merch on Creative Universe.`,
    openGraph: {
      title: merch.name,
      description: merch.description || '',
      type: 'product',
      url: `https://yourdomain.com/merch/${merch.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: merch.name,
      description: merch.description || '',
    },
  };
}

export default async function MerchDetail({ params }: { params: { id: string } }) {
  const merch = await getMerch(params.id);
  if (!merch) return notFound();
  const recommendations = await getRecommendations(merch.id);
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: merch.name,
            description: merch.description,
            offers: {
              '@type': 'Offer',
              price: merch.price,
              priceCurrency: 'USD',
              availability: merch.inStock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
            },
            url: `https://yourdomain.com/merch/${merch.id}`,
          }),
        }}
        key="merch-jsonld"
      />
      <section className="w-full max-w-2xl mb-12">
        <h1 className="text-3xl font-bold mb-2">{merch.name}</h1>
        <div className="text-sm text-gray-500 mb-4">{merch.inStock ? 'In Stock' : 'Out of Stock'} | ${merch.price}</div>
        <article className="prose dark:prose-invert max-w-none mb-4">{merch.description || 'No description.'}</article>
      </section>
      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="w-full max-w-3xl mt-12">
          <h3 className="text-2xl font-bold mb-4">You might also like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recommendations.map((rec: any) => (
              <Link key={rec.id} href={`/merch/${rec.id}`} className="block bg-white dark:bg-gray-800 rounded-lg shadow p-4 hover:scale-105 transition-transform">
                <div className="font-semibold text-lg mb-2">{rec.name}</div>
                <div className="text-xs text-gray-500">${rec.price}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
} 