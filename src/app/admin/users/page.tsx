"use client";
import React, { useEffect, useState } from 'react';

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<any | null>(null);
  const [deleting, setDeleting] = useState<any | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  function fetchUsers() {
    setLoading(true);
    setError(null);
    fetch('/api/user/get')
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch users');
        return res.json();
      })
      .then(setUsers)
      .catch(() => setError('Failed to load users.'))
      .finally(() => setLoading(false));
  }

  const filtered = users.filter(
    (u: any) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase())
  );

  async function handleEditSave() {
    setActionLoading(true);
    setActionError(null);
    try {
      const res = await fetch('/api/user/put', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      if (!res.ok) throw new Error('Failed to update user');
      setEditing(null);
      fetchUsers();
    } catch (err: any) {
      setActionError(err.message || 'Failed to update user');
    }
    setActionLoading(false);
  }

  async function handleDeleteConfirm() {
    setActionLoading(true);
    setActionError(null);
    try {
      const res = await fetch('/api/user/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleting.id }),
      });
      if (!res.ok) throw new Error('Failed to delete user');
      setDeleting(null);
      fetchUsers();
    } catch (err: any) {
      setActionError(err.message || 'Failed to delete user');
    }
    setActionLoading(false);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">User Management</h1>
      <input
        className="mb-4 px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 w-full max-w-md"
        placeholder="Search users by name or email..."
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {loading ? (
        <div>Loading users...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : (
        <table className="w-full bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Role</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={4} className="text-center p-4 text-gray-500">No users found.</td></tr>
            ) : (
              filtered.map((user: any) => (
                <tr key={user.id} className="border-b border-gray-100 dark:border-gray-700">
                  <td className="p-3">{user.name}</td>
                  <td className="p-3">{user.email}</td>
                  <td className="p-3">{user.role || 'user'}</td>
                  <td className="p-3 flex gap-2">
                    <button className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setEditing(user)}>Edit</button>
                    <button className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600" onClick={() => setDeleting(user)}>Delete</button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 w-full max-w-md">
            <h2 className="text-xl font-bold mb-4">Edit User</h2>
            <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleEditSave(); }}>
              <div>
                <label className="block text-sm font-semibold mb-1">Name</label>
                <input className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Email</label>
                <input className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" value={editing.email} onChange={e => setEditing({ ...editing, email: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">Role</label>
                <select className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" value={editing.role || 'user'} onChange={e => setEditing({ ...editing, role: e.target.value })}>
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              {actionError && <div className="text-red-500 text-sm">{actionError}</div>}
              <div className="flex gap-2 justify-end mt-6">
                <button type="button" className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded" onClick={() => setEditing(null)}>Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded" disabled={actionLoading}>{actionLoading ? 'Saving...' : 'Save'}</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      {deleting && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-8 w-full max-w-sm">
            <h2 className="text-xl font-bold mb-4 text-red-600">Delete User</h2>
            <p>Are you sure you want to delete <b>{deleting.name}</b>?</p>
            {actionError && <div className="text-red-500 text-sm mt-2">{actionError}</div>}
            <div className="flex gap-2 justify-end mt-6">
              <button type="button" className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded" onClick={() => setDeleting(null)}>Cancel</button>
              <button type="button" className="px-4 py-2 bg-red-600 text-white rounded" onClick={handleDeleteConfirm} disabled={actionLoading}>{actionLoading ? 'Deleting...' : 'Delete'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
} 