"use client";
import Image from "next/image";
import Link from "next/link";

export default function Header() {
  return (
    <nav className="w-full flex items-center justify-start pl-4 py-4 bg-white/80 dark:bg-black/80 shadow-sm fixed top-0 left-0 z-50 backdrop-blur-md">
      <div className="flex items-center gap-4">
        <Image
          src="/next.svg"
          alt="Logo"
          width={40}
          height={40}
          className="dark:invert"
        />
        <div className="flex items-center gap-2 ml-12">
          <Link href="/" className="px-3 py-1 rounded hover:bg-black/10 dark:hover:bg-white/10 font-medium">Home</Link>
          <Link href="/about" className="px-3 py-1 rounded hover:bg-black/10 dark:hover:bg-white/10 font-medium">About</Link>
          <Link href="/careers" className="px-3 py-1 rounded hover:bg-black/10 dark:hover:bg-white/10 font-medium">Careers</Link>
          <Link href="/contact" className="px-3 py-1 rounded hover:bg-black/10 dark:hover:bg-white/10 font-medium">Contact Us</Link>
          {/* Dropdown */}
          <div className="relative inline-block group">
            <button className="px-3 py-1 rounded hover:bg-black/10 dark:hover:bg-white/10 font-medium flex items-center gap-1 w-full">
              More
              <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </button>
            <div className="absolute left-0 mt-2 w-full min-w-[140px] bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded shadow-lg opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity z-50">
              <Link href="/blogs" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10">Blogs</Link>
              <Link href="/comics" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10">Comics</Link>
              <Link href="/games" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10">Games</Link>
              <Link href="/merch" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10">Merch</Link>
              {/* Movies dropdown */}
              <div className="relative group/movies">
                <button className="w-full text-left block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 flex items-center justify-between focus:outline-none">
                  Movies
                  <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </button>
                <div className="absolute left-full top-0 min-w-full bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded shadow-lg opacity-0 pointer-events-none group-hover/movies:opacity-100 group-hover/movies:pointer-events-auto transition-opacity z-50 flex flex-col">
                  <Link href="/movies/animated" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 whitespace-nowrap">Animated</Link>
                  <Link href="/movies/live-action" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 whitespace-nowrap">Live-Action</Link>
                </div>
              </div>
              <Link href="/novels" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10">Novels</Link>
              {/* Series dropdown */}
              <div className="relative group/series">
                <button className="w-full text-left block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 flex items-center justify-between focus:outline-none">
                  Series
                  <svg className="w-3 h-3 ml-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7-7" /></svg>
                </button>
                <div className="absolute left-full top-0 min-w-full bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded shadow-lg opacity-0 pointer-events-none group-hover/series:opacity-100 group-hover/series:pointer-events-auto transition-opacity z-50 flex flex-col">
                  <Link href="/series/animated" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 whitespace-nowrap">Animated</Link>
                  <Link href="/series/live-action" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 whitespace-nowrap">Live-Action</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
} 