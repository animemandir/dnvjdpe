"use client";
import Image from "next/image";
import React, { useState } from "react";

export default function ContactClient() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/contactmessage/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("Message sent!");
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus("Failed to send message.");
      }
    } catch {
      setStatus("Failed to send message.");
    }
    setLoading(false);
  }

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
          <div key={i} className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 flex flex-col items-center hover:scale-105 focus-within:scale-105 transition-transform outline-none" tabIndex={0} aria-label={title}>
            <Image src={icon} alt={title} width={40} height={40} className="mb-4" />
            <span className="text-xl font-bold mb-2">{title}</span>
            <span className="text-gray-600 dark:text-gray-300 text-sm text-center">{desc}</span>
          </div>
        ))}
      </section>
      <section className="w-full max-w-2xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8">
          <h2 className="text-2xl font-bold mb-4 text-center">Send us a message</h2>
          <form className="space-y-6" onSubmit={handleSubmit} aria-label="Contact form">
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus-visible:ring-2 focus-visible:ring-blue-400 outline-none" placeholder="Your Name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required aria-required="true" aria-label="Name" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus-visible:ring-2 focus-visible:ring-blue-400 outline-none" placeholder="you@email.com" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} required aria-required="true" aria-label="Email" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1" htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus-visible:ring-2 focus-visible:ring-blue-400 outline-none" rows={4} placeholder="How can we help?" value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} required aria-required="true" aria-label="Message" />
            </div>
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-400 text-white px-4 py-2 rounded font-semibold transition outline-none" disabled={loading} aria-label="Send Message">{loading ? "Sending..." : "Send Message"}</button>
            {status && <div className={`text-center mt-2 text-sm ${status.includes('fail') ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>{status}</div>}
          </form>
        </div>
      </section>
    </main>
  );
} 