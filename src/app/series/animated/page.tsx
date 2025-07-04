export default function SeriesAnimated() {
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      {/* Hero Section */}
      <section className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Animated Series</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Enjoy our animated series—fun, imaginative, and perfect for all ages.
        </p>
      </section>
      {/* Featured Animated Series */}
      <section className="w-full max-w-4xl mb-12">
        <div className="bg-orange-100 dark:bg-orange-900 rounded-lg shadow p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="w-32 h-32 bg-orange-200 dark:bg-orange-800 rounded-lg" />
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">Featured: The Colorful Quest</h2>
            <p className="text-gray-700 dark:text-gray-200 mb-2">A vibrant animated series full of adventure and laughter.</p>
            <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded font-semibold transition">Watch Now</button>
          </div>
        </div>
      </section>
      {/* Animated Series Grid */}
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
              <div className="w-28 h-20 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
              <h3 className="font-semibold text-lg mb-2">Animated Series {i}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 text-center">A fun and imaginative animated series.</p>
              <button className="mt-auto bg-orange-600 hover:bg-orange-700 text-white px-3 py-1 rounded font-semibold transition">Details</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
} 