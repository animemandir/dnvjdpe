"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import Header from "../components/Header";

export default function Home() {
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      {/* Hero Section */}
      <section className="w-full max-w-3xl text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-4">Welcome to Our Creative Universe</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Explore stories, worlds, and ideas across blogs, comics, movies, novels, and more. Dive in and discover something new!
        </p>
        <div className="flex justify-center gap-4 mt-4 flex-wrap">
          <Link href="/about" className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded font-semibold transition">About Us</Link>
          <Link href="/careers" className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded font-semibold transition">Careers</Link>
          <Link href="/contact" className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded font-semibold transition">Contact</Link>
        </div>
      </section>
      {/* Explore Sections */}
      <section className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { href: "/blogs", label: "Blogs", color: "bg-blue-100 dark:bg-blue-900", icon: "/file.svg" },
          { href: "/comics", label: "Comics", color: "bg-purple-100 dark:bg-purple-900", icon: "/window.svg" },
          { href: "/games", label: "Games", color: "bg-teal-100 dark:bg-teal-900", icon: "/vercel.svg" },
          { href: "/merch", label: "Merch", color: "bg-green-100 dark:bg-green-900", icon: "/vercel.svg" },
          { href: "/movies/animated", label: "Movies", color: "bg-pink-100 dark:bg-pink-900", icon: "/globe.svg" },
          { href: "/novels", label: "Novels", color: "bg-indigo-100 dark:bg-indigo-900", icon: "/file.svg" },
          { href: "/series/animated", label: "Series", color: "bg-orange-100 dark:bg-orange-900", icon: "/window.svg" },
          { href: "/songs", label: "Songs", color: "bg-red-100 dark:bg-red-900", icon: "/music.svg" },
        ].map(({ href, label, color, icon }, i) => (
          <Link
            key={i}
            href={href}
            className={`${color} rounded-lg shadow p-6 flex flex-col items-center hover:scale-105 transition-transform`}
          >
            <Image src={icon} alt={label} width={40} height={40} className="mb-4" />
            <span className="text-xl font-bold mb-2">{label}</span>
            <span className="text-gray-600 dark:text-gray-300 text-sm text-center">Explore our {label.toLowerCase()} collection</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
