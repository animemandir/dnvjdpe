import Image from "next/image";
import React from "react";

export const metadata = {
  title: "About Us",
  description: "Learn about our mission, team, and values at Creative Universe.",
  openGraph: {
    title: "Creative Universe | About Us",
    description: "Learn about our mission, team, and values at Creative Universe.",
    url: "https://yourdomain.com/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Creative Universe | About Us",
    description: "Learn about our mission, team, and values at Creative Universe.",
  },
};

const features = [
  { icon: "/file.svg", title: "Our Mission", desc: "To build a vibrant community where stories come alive, ideas flourish, and everyone finds something to love." },
  { icon: "/window.svg", title: "Our Team", desc: "A diverse group of creators, developers, and dreamers working together to make magic happen." },
  { icon: "/globe.svg", title: "Our Values", desc: "Creativity, diversity, and innovation are at the heart of everything we do." },
];

export default function About() {
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      {/* Hero Section */}
      <section className="w-full max-w-3xl text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-4">About Us</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          We are passionate creators, storytellers, and innovators. Our mission is to inspire and entertain through diverse media—blogs, comics, movies, novels, and more.
        </p>
      </section>
      <section className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {features.length === 0 ? (
          <div className="col-span-full text-center text-gray-500 dark:text-gray-400">No features to display.</div>
        ) : (
          features.map(({ icon, title, desc }, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center hover:scale-105 focus-within:scale-105 transition-transform outline-none"
              tabIndex={0}
              aria-label={title}
            >
              <Image src={icon} alt={title} width={40} height={40} className="mb-4" />
              <span className="text-xl font-bold mb-2">{title}</span>
              <span className="text-gray-600 dark:text-gray-300 text-sm text-center">{desc}</span>
            </div>
          ))
        )}
      </section>
    </main>
  );
} 