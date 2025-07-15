import * as React from "react";

export default function Songs() {
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      {/* Hero Section */}
      <section className="w-full max-w-3xl text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-4">Music Collection</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Discover our collection of original songs, soundtracks, and musical creations.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mb-4">
          {["Pop", "Rock", "Electronic", "Jazz", "Classical", "Soundtrack"].map((genre) => (
            <span key={genre} className="inline-block bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-3 py-1 rounded-full text-xs font-semibold">{genre}</span>
          ))}
        </div>
      </section>
      {/* Featured Song */}
      <section className="w-full max-w-4xl mb-12">
        <div className="bg-red-100 dark:bg-red-900 rounded-lg shadow p-6 flex flex-col md:flex-row items-center gap-6">
          <div className="w-32 h-32 bg-red-200 dark:bg-red-800 rounded-lg flex items-center justify-center">
            <svg className="w-16 h-16 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z"/>
            </svg>
          </div>
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-2xl font-bold mb-2">Featured: "Echoes of Tomorrow"</h2>
            <p className="text-gray-700 dark:text-gray-200 mb-2">An epic orchestral piece that takes you on a journey through time and space.</p>
            <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded font-semibold transition">Listen Now</button>
          </div>
        </div>
      </section>
      {/* Songs Grid */}
      <section className="w-full max-w-5xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center">
              <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-12 h-12 text-gray-500 dark:text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M18 3a1 1 0 00-1.196-.98l-10 2A1 1 0 006 5v9.114A4.369 4.369 0 005 14c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V7.82l8-1.6v5.894A4.37 4.37 0 0015 12c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2V3z"/>
                </svg>
              </div>
              <h3 className="font-semibold text-lg mb-2">Song Title {i}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 text-center">A beautiful melody that captures the essence of our stories.</p>
              <button className="mt-auto bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded font-semibold transition">Play</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
} 