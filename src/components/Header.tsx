"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";

export default function Header() {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { data: session, status } = useSession();
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, message: "Welcome to the platform!", read: false },
    { id: 2, message: "Your profile was updated.", read: false },
    { id: 3, message: "Check out the new comics section!", read: false },
  ]);
  const notificationsRef = useRef<HTMLDivElement>(null);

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

  // Close notifications dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (notificationsRef.current && !notificationsRef.current.contains(e.target as Node)) {
        setNotificationsOpen(false);
      }
    }
    if (notificationsOpen) {
      document.addEventListener("mousedown", handleClick);
    } else {
      document.removeEventListener("mousedown", handleClick);
    }
    return () => document.removeEventListener("mousedown", handleClick);
  }, [notificationsOpen]);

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

        {/* Notification Bell */}
        <div className="relative" ref={notificationsRef}>
          <button
            className="p-2 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors relative"
            onClick={() => {
              setNotificationsOpen((v) => !v);
              setNotifications((prev) => prev.map(n => ({ ...n, read: true })));
            }}
            aria-label="Notifications"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {notifications.some(n => !n.read) && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            )}
          </button>
          {notificationsOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded shadow-lg z-50 flex flex-col py-2 animate-fade-in">
              <div className="px-4 py-2 text-sm font-semibold border-b border-gray-100 dark:border-gray-800">Notifications</div>
              {notifications.length === 0 ? (
                <div className="px-4 py-4 text-gray-500 text-sm">No notifications.</div>
              ) : (
                notifications.map(n => (
                  <div key={n.id} className={`px-4 py-2 text-sm ${n.read ? "text-gray-500" : "text-black dark:text-white font-bold"}`}>{n.message}</div>
                ))
              )}
            </div>
          )}
        </div>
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
            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-black border border-gray-200 dark:border-gray-700 rounded shadow-lg z-50 flex flex-col py-2 animate-fade-in">
              {session && session.user ? (
                <>
                  <div className="px-4 py-2 text-sm text-gray-700 dark:text-gray-200 border-b border-gray-100 dark:border-gray-800">
                    {session.user.name || session.user.email}
                  </div>
                  <button onClick={() => { setProfileOpen(false); signOut({ callbackUrl: "/" }); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Sign Out</button>
                  <button onClick={() => { setProfileOpen(false); router.push('/profile'); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Profile</button>
                  <button onClick={() => { setProfileOpen(false); router.push('/subscribe'); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Subscribe</button>
                  {session.user.email === "admin@example.com" && (
                    <button onClick={() => { setProfileOpen(false); router.push('/admin'); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Admin Dashboard</button>
                  )}
                </>
              ) : (
                <>
                  <button onClick={() => { setProfileOpen(false); router.push('/login'); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Login</button>
                  <button onClick={() => { setProfileOpen(false); router.push('/signup'); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Create Account</button>
                  <button onClick={() => { setProfileOpen(false); router.push('/subscribe'); }} className="text-left px-4 py-2 hover:bg-black/10 dark:hover:bg-white/10 transition-colors">Subscribe</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
} 