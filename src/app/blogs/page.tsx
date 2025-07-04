export default function Blogs() {
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      {/* Hero Section */}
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
      {/* Featured Post */}
      <section className="w-full max-w-4xl mb-12">
        <div className="bg-blue-100 dark:bg-blue-900 rounded-lg shadow p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">Featured: The Power of Storytelling</h2>
            <p className="text-gray-700 dark:text-gray-200 mb-2">Discover how stories shape our world and inspire creativity in every medium.</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition">Read More</button>
          </div>
          <div className="w-32 h-32 bg-blue-200 dark:bg-blue-800 rounded-lg" />
        </div>
      </section>
      {/* Blog Grid */}
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col">
              <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
              <h3 className="font-semibold text-lg mb-2">Blog Post Title {i}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">A short summary of the blog post goes here. Engaging and informative.</p>
              <button className="mt-auto bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded font-semibold transition">Read</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
} 