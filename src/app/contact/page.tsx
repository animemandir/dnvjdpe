import Image from "next/image";

export default function Contact() {
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <section className="w-full max-w-3xl text-center mb-12">
        <h1 className="text-5xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
          Have a question, suggestion, or just want to say hello? Reach out to us!
        </p>
      </section>
      <section className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mb-12">
        {[
          { icon: "/file.svg", title: "Email", desc: "info@example.com" },
          { icon: "/window.svg", title: "Phone", desc: "+1 234 567 890" },
          { icon: "/globe.svg", title: "Address", desc: "123 Main St, City, Country" },
        ].map(({ icon, title, desc }, i) => (
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center hover:scale-105 transition-transform">
            <Image src={icon} alt={title} width={40} height={40} className="mb-4" />
            <span className="text-xl font-bold mb-2">{title}</span>
            <span className="text-gray-600 dark:text-gray-300 text-sm text-center">{desc}</span>
          </div>
        ))}
      </section>
      <section className="w-full max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold mb-4 text-center">Send us a message</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-1">Name</label>
              <input className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900" placeholder="Your Name" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Email</label>
              <input className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900" placeholder="you@email.com" type="email" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1">Message</label>
              <textarea className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900" rows={4} placeholder="How can we help?" />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded font-semibold transition">Send Message</button>
          </form>
        </div>
      </section>
    </main>
  );
} 