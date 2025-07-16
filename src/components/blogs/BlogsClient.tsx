"use client";
import React, { useState, useEffect } from 'react';
import SkeletonLoader from '@/components/SkeletonLoader';
import Link from 'next/link';

function BlogsJsonLd({ blogs }: { blogs: any[] }) {
  if (!blogs || blogs.length === 0) return null;
  const articles = blogs.map(blog => ({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: blog.title,
    description: blog.content?.slice(0, 160) || '',
    datePublished: blog.createdAt || '',
    dateModified: blog.updatedAt || blog.createdAt || '',
    author: {
      '@type': 'Person',
      name: blog.author || 'Creative Universe',
    },
    url: `https://yourdomain.com/blogs/${blog.id}`,
  }));
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(articles.length === 1 ? articles[0] : articles) }}
      key="blogs-jsonld"
    />
  );
}

export default function BlogsClient() {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch('/api/blog/get')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch blogs');
        return res.json();
      })
      .then(setBlogs)
      .catch(() => setError('Failed to load blogs.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <BlogsJsonLd blogs={blogs} />
      <section className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Our Blog</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Insights, stories, and updates from our creative team.
        </p>
        <input
          className="w-full max-w-md px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 mb-4"
          placeholder="Search blog posts..."
        />
      </section>
      {/* Blog Grid */}
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {loading ? (
            <SkeletonLoader count={6} type="card" />
          ) : error ? (
            <div className="col-span-full text-center text-red-500">{error}</div>
          ) : blogs.length === 0 ? (
            <div className="col-span-full text-center text-gray-500 dark:text-gray-400">No blog posts found.</div>
          ) : (
            blogs.map((blog: any) => (
              <div key={blog.id} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col">
                <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
                <h3 className="font-semibold text-lg mb-2">{blog.title}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">{blog.content?.slice(0, 80) || 'No summary.'}</p>
                <span className="text-xs text-blue-600 dark:text-blue-300 mb-4">{blog.published ? 'Published' : 'Draft'}</span>
                <Link href={`/blogs/${blog.id}`} className="mt-auto bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded font-semibold transition text-center">Read</Link>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
} 