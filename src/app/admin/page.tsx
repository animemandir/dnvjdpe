export default function AdminHome() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Welcome to the Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <a href="/admin/users" className="block bg-blue-100 dark:bg-blue-900 rounded-lg shadow p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-bold mb-2">User Management</h2>
          <p>View and manage users.</p>
        </a>
        <a href="/admin/content" className="block bg-green-100 dark:bg-green-900 rounded-lg shadow p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-bold mb-2">Content Management</h2>
          <p>Manage blogs, merch, and more.</p>
        </a>
        <a href="/admin/analytics" className="block bg-yellow-100 dark:bg-yellow-900 rounded-lg shadow p-6 hover:scale-105 transition-transform">
          <h2 className="text-xl font-bold mb-2">Analytics</h2>
          <p>View site analytics and reports.</p>
        </a>
      </div>
    </div>
  );
} 