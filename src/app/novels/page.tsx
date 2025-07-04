export default function Novels() {
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      {/* Hero Section */}
      <section className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Novels</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Discover our collection of novels—epic adventures, heartfelt dramas, and more.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {["Fantasy", "Sci-Fi", "Drama", "Mystery", "Romance"].map((genre) => (
            <span key={genre} className="inline-block bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-3 py-1 rounded-full text-xs font-semibold">{genre}</span>
          ))}
        </div>
      </section>
      {/* Featured Novel */}
      <section className="w-full max-w-4xl mb-12">
        <div className="bg-indigo-100 dark:bg-indigo-900 rounded-lg shadow p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="w-32 h-40 bg-indigo-200 dark:bg-indigo-800 rounded-lg" />
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">Featured: The Lost Kingdom</h2>
            <p className="text-gray-700 dark:text-gray-200 mb-2">An epic fantasy novel of courage, magic, and destiny.</p>
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded font-semibold transition">Read More</button>
          </div>
        </div>
      </section>
      {/* Novels Grid */}
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
              <div className="w-28 h-36 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
              <h3 className="font-semibold text-lg mb-2">Novel Title {i}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 text-center">A captivating story in a unique world.</p>
              <button className="mt-auto bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded font-semibold transition">Details</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
} 