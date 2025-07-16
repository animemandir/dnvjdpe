"use client";
import React, { useState } from "react";

export default function SubscribeClient() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const plans = [
    {
      name: "Free",
      price: "$0/mo",
      features: [
        "Access to public content",
        "Basic community access",
        "Newsletter subscription"
      ],
      color: "border-gray-300",
      button: "Get Started"
    },
    {
      name: "Pro",
      price: "$9/mo",
      features: [
        "All Free features",
        "Early access to new content",
        "Ad-free experience",
        "Downloadable resources"
      ],
      color: "border-blue-500",
      button: "Subscribe"
    },
    {
      name: "Premium",
      price: "$19/mo",
      features: [
        "All Pro features",
        "Exclusive members-only content",
        "VIP community events",
        "Direct creator Q&A"
      ],
      color: "border-yellow-400",
      button: "Subscribe"
    }
  ];

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      const res = await fetch("/api/subscription/post", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("Subscribed!");
        setEmail("");
      } else {
        setStatus("Failed to subscribe.");
      }
    } catch {
      setStatus("Failed to subscribe.");
    }
    setLoading(false);
  }

  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <section className="w-full max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">Choose Your Membership</h1>
        <form className="max-w-md mx-auto mb-8" onSubmit={handleSubmit} aria-label="Subscribe form">
          <div className="flex gap-2">
            <input
              type="email"
              className="flex-1 px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus-visible:ring-2 focus-visible:ring-blue-400 outline-none"
              placeholder="Your email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              aria-label="Email"
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-400 text-white px-4 py-2 rounded font-semibold transition outline-none" disabled={loading} aria-label="Subscribe">
              {loading ? "Subscribing..." : "Subscribe"}
            </button>
          </div>
          {status && <div className={`text-center mt-2 text-sm ${status.includes('fail') ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>{status}</div>}
        </form>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div key={plan.name} className={`bg-white dark:bg-gray-800 rounded-lg shadow p-8 border-2 ${plan.color} flex flex-col items-center hover:scale-105 focus-within:scale-105 transition-transform outline-none`} tabIndex={0} aria-label={plan.name}>
              <h2 className="text-2xl font-bold mb-2">{plan.name}</h2>
              <div className="text-3xl font-extrabold mb-4">{plan.price}</div>
              <ul className="mb-6 space-y-2 text-gray-700 dark:text-gray-200 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2">
                    <span className="inline-block w-2 h-2 bg-green-500 rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button className={`w-full mt-auto px-4 py-2 rounded font-semibold transition text-white outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${plan.name === 'Free' ? 'bg-gray-400 hover:bg-gray-500' : plan.name === 'Pro' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-yellow-500 hover:bg-yellow-600'}`} aria-label={plan.button}>{plan.button}</button>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
} 