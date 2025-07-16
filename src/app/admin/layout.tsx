"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useSession } from "next-auth/react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [authorized, setAuthorized] = useState(false);
  const [checked, setChecked] = useState(false);
  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "loading") return;
    if (session && session.user && session.user.email === "admin@example.com") {
      setAuthorized(true);
    } else {
      setAuthorized(false);
    }
    setChecked(true);
  }, [session, status]);

  if (!checked) {
    return <div className="flex-1 flex items-center justify-center">Checking admin access...</div>;
  }

  if (!authorized) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-900">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-8">
          <h1 className="text-2xl font-bold mb-4 text-red-600">Access Denied</h1>
          <p className="mb-4">You must be logged in as <b>admin@example.com</b> to access the admin dashboard.</p>
          <Link href="/login" className="text-blue-600 hover:underline">Go to Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-100 dark:bg-gray-900">
      <aside className="w-64 bg-white dark:bg-gray-800 shadow-lg p-6 flex flex-col gap-4">
        <h2 className="text-2xl font-bold mb-6">Admin Dashboard</h2>
        <nav className="flex flex-col gap-2">
          <Link href="/admin" className="hover:underline">Home</Link>
          <Link href="/admin/users" className="hover:underline">Users</Link>
          <Link href="/admin/content" className="hover:underline">Content</Link>
          <Link href="/admin/analytics" className="hover:underline">Analytics</Link>
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
} 