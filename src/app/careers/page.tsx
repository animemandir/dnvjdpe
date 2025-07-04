import Image from "next/image";

export default function Careers() {
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      {/* Hero Section */}
      <section className="w-full max-w-3xl text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-4">Join Our Team</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          We're looking for passionate, creative, and driven people to help us shape the future of storytelling and entertainment.
        </p>
        <div className="flex justify-center gap-4 mt-4">
          <span className="inline-block bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200 px-3 py-1 rounded-full text-xs font-semibold">Growth</span>
          <span className="inline-block bg-pink-100 text-pink-800 dark:bg-pink-900 dark:text-pink-200 px-3 py-1 rounded-full text-xs font-semibold">Collaboration</span>
          <span className="inline-block bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200 px-3 py-1 rounded-full text-xs font-semibold">Impact</span>
        </div>
      </section>
      {/* Job Openings */}
      <section className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {[
          { icon: "/file.svg", title: "Frontend Developer", desc: "React, Next.js, Tailwind CSS" },
          { icon: "/window.svg", title: "Content Writer", desc: "Blogs, Comics, Novels" },
          { icon: "/globe.svg", title: "Marketing Specialist", desc: "Digital campaigns, Social media" },
        ].map(({ icon, title, desc }, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center hover:scale-105 transition-transform">
            <Image src={icon} alt={title} width={40} height={40} className="mb-4" />
            <span className="text-xl font-bold mb-2">{title}</span>
            <span className="text-gray-600 dark:text-gray-300 text-sm text-center mb-4">{desc}</span>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition">Apply</button>
          </div>
        ))}
      </section>
      {/* Call to Action */}
      <section className="w-full max-w-xl text-center mt-8">
        <h2 className="text-xl font-bold mb-2">Don't see your role?</h2>
        <p className="text-gray-700 dark:text-gray-300 mb-4">We're always looking for talented people. Send us your resume and tell us how you can make a difference!</p>
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded font-semibold transition">Send Resume</button>
      </section>
    </main>
  );
} 