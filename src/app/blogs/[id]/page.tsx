import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';

async function getBlog(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/blog/get`, { cache: 'no-store' });
  if (!res.ok) throw new Error('Failed to fetch blog');
  const blogs = await res.json();
  return blogs.find((b: any) => b.id === Number(id));
}

async function getRecommendations(currentId: number, author: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL || ''}/api/blog/get`, { cache: 'no-store' });
  if (!res.ok) return [];
  const blogs = await res.json();
  let recs = blogs.filter((b: any) => b.id !== currentId && b.author === author);
  if (recs.length < 4) {
    const others = blogs.filter((b: any) => b.id !== currentId && !recs.includes(b));
    recs = recs.concat(others.slice(0, 4 - recs.length));
  }
  return recs.slice(0, 4);
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const blog = await getBlog(params.id);
  if (!blog) return {};
  return {
    title: blog.title,
    description: blog.content?.slice(0, 160) || '',
    openGraph: {
      title: blog.title,
      description: blog.content?.slice(0, 160) || '',
      type: 'article',
      url: `https://yourdomain.com/blogs/${blog.id}`,
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blog.content?.slice(0, 160) || '',
    },
  };
}

export default async function BlogDetail({ params }: { params: { id: string } }) {
  const blog = await getBlog(params.id);
  if (!blog) return notFound();
  const recommendations = await getRecommendations(blog.id, blog.author);
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: blog.title,
            description: blog.content?.slice(0, 160) || '',
            datePublished: blog.createdAt,
            dateModified: blog.updatedAt || blog.createdAt,
            author: {
              '@type': 'Person',
              name: blog.author || 'Creative Universe',
            },
            url: `https://yourdomain.com/blogs/${blog.id}`,
          }),
        }}
        key="blog-jsonld"
      />
      <section className="w-full max-w-2xl mb-12">
        <h1 className="text-3xl font-bold mb-2">{blog.title}</h1>
        <div className="text-sm text-gray-500 mb-4">By {blog.author || 'Unknown'} | {blog.createdAt?.slice(0, 10)}</div>
        <article className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: blog.content || '' }} />
      </section>
      {/* Recommendations */}
      {recommendations.length > 0 && (
        <section className="w-full max-w-3xl mt-12">
          <h3 className="text-2xl font-bold mb-4">You might also like</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {recommendations.map((rec: any) => (
              <Link key={rec.id} href={`/blogs/${rec.id}`} className="block bg-white dark:bg-gray-800 rounded-lg shadow p-4 hover:scale-105 transition-transform">
                <div className="font-semibold text-lg mb-2">{rec.title}</div>
                <div className="text-xs text-gray-500">By {rec.author}</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
} 