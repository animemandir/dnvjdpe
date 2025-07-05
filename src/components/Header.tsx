"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Header() {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    if (profileOpen) {
      document.addEventListener("mousedown", handleClick);
    } else {
      document.removeEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [profileOpen]);

  return (
    <nav className="w-full flex items-center justify-between px-4 py-4 bg-white/80 dark:bg-black/80 shadow-sm fixed top-0 left-0 z-50 backdrop-blur-md">
      {/* Left side - Logo and Navigation */}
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
              <Link href="/songs" className="block px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10">Songs</Link>
            </div>
          </div>
        </div>
      </div>
      
      {/* Right side - Search, Profile, and Membership */}
      <div className="flex items-center gap-4">
        {/* Search Bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search..."
            className="w-64 px-4 py-2 pl-10 rounded-lg border border-gray-300 dark:border-gray-700 bg-white/90 dark:bg-black/90 backdrop-blur-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400"
          />
          <svg
            className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        {/* Membership Icon as Simple Yellow Crown */}
        <button className="p-2 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors relative" onClick={() => router.push('/subscribe')} aria-label="Membership">
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="#facc15"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M4 17L4 9L8 13L12 7L16 13L20 9V17H4Z" />
            <rect x="4" y="17" width="16" height="3" rx="1.5" />
          </svg>
        </button>

        {/* Profile Icon Dropdown */}
        <div className="relative" ref={profileRef}>
          <button
            className="p-2 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
            onClick={() => setProfileOpen((v) => !v)}
            aria-haspopup="true"
            aria-expanded={profileOpen}
          >
            <svg
              className="w-6 h-6 text-gray-700 dark:text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </button>
          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded shadow-lg z-50 flex flex-col py-2 animate-fade-in">
              <button onClick={() => { setProfileOpen(false); router.push('/login'); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Login</button>
              <button onClick={() => { setProfileOpen(false); router.push('/create-account'); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Create Account</button>
              <button onClick={() => { setProfileOpen(false); router.push('/subscribe'); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Subscribe</button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
} 