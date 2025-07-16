"use client";
import React, { useEffect, useState } from 'react';

const CONTENT_TYPES = [
  { key: 'blog', label: 'Blogs' },
  { key: 'merch', label: 'Merch' },
  { key: 'movie', label: 'Movies' },
  { key: 'series', label: 'Series' },
  { key: 'game', label: 'Games' },
  { key: 'song', label: 'Songs' },
  { key: 'comic', label: 'Comics' },
  { key: 'novel', label: 'Novels' }
];

export default function AdminContent() {
  const [type, setType] = useState('blog');
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<any | null>(null);
  const [deleting, setDeleting] = useState<any | null>(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  useEffect(() => {
    fetchItems();
  }, [type]);

  function fetchItems() {
    setLoading(true);
    setError(null);
    fetch(`/api/${type}/get`)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch content');
        return res.json();
      })
      .then(setItems)
      .catch(() => setError('Failed to load content.'))
      .finally(() => setLoading(false));
  }

  const filtered = items.filter((item: any) => {
    if (type === 'blog') {
      return (
        item.title?.toLowerCase().includes(search.toLowerCase()) ||
        item.content?.toLowerCase().includes(search.toLowerCase())
      );
    } else if (type === 'merch') {
      return (
        item.name?.toLowerCase().includes(search.toLowerCase()) ||
        item.description?.toLowerCase().includes(search.toLowerCase())
      );
    }
    return true;
  });

  async function handleEditSave() {
    setActionLoading(true);
    setActionError(null);
    try {
      const res = await fetch(`/api/${type}/put`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editing),
      });
      if (!res.ok) throw new Error('Failed to update item');
      setEditing(null);
      fetchItems();
    } catch (err: any) {
      setActionError(err.message || 'Failed to update item');
    }
    setActionLoading(false);
  }

  async function handleDeleteConfirm() {
    setActionLoading(true);
    setActionError(null);
    try {
      const res = await fetch(`/api/${type}/delete`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: deleting.id }),
      });
      if (!res.ok) throw new Error('Failed to delete item');
      setDeleting(null);
      fetchItems();
    } catch (err: any) {
      setActionError(err.message || 'Failed to delete item');
    }
    setActionLoading(false);
  }

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Content Management</h1>
      <div className="flex gap-4 mb-4">
        {CONTENT_TYPES.map(t => (
          <button
            key={t.key}
            className={`px-4 py-2 rounded font-semibold transition ${type === t.key ? 'bg-blue-600 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200'}`}
            onClick={() => setType(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <input
        className="mb-4 px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 w-full max-w-md"
        placeholder={`Search ${type === 'blog' ? 'blogs' : 'merch'}...`}
        value={search}
        onChange={e => setSearch(e.target.value)}
      />
      {loading ? (
        <div>Loading {type}...</div>
      ) : error ? (
        <div className="text-red-500">{error}</div>
      ) : (
        <table className="w-full bg-white dark:bg-gray-800 rounded shadow overflow-hidden">
          <thead>
            <tr className="bg-gray-200 dark:bg-gray-700">
              {type === 'blog' ? (
                <>
                  <th className="p-3 text-left">Title</th>
                  <th className="p-3 text-left">Content</th>
                  <th className="p-3 text-left">Actions</th>
                </>
              ) : (
                <>
                  <th className="p-3 text-left">Name</th>
                  <th className="p-3 text-left">Description</th>
                  <th className="p-3 text-left">Price</th>
                  <th className="p-3 text-left">Actions</th>
                </>
              )}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={type === 'blog' ? 3 : 4} className="text-center p-4 text-gray-500">No items found.</td></tr>
            ) : (
              filtered.map((item: any) => (
                <tr key={item.id} className="border-b border-gray-100 dark:border-gray-700">
                  {type === 'blog' ? (
                    <>
                      <td className="p-3">{item.title}</td>
                      <td className="p-3">{item.content?.slice(0, 60)}...</td>
                      <td className="p-3 flex gap-2">
                        <button className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setEditing(item)}>Edit</button>
                        <button className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600" onClick={() => setDeleting(item)}>Delete</button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="p-3">{item.name}</td>
                      <td className="p-3">{item.description}</td>
                      <td className="p-3">${item.price}</td>
                      <td className="p-3 flex gap-2">
                        <button className="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => setEditing(item)}>Edit</button>
                        <button className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600" onClick={() => setDeleting(item)}>Delete</button>
                      </td>
                    </>
                  )}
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
            <h2 className="text-xl font-bold mb-4">Edit {type === 'blog' ? 'Blog' : 'Merch'}</h2>
            <form className="space-y-4" onSubmit={e => { e.preventDefault(); handleEditSave(); }}>
              {type === 'blog' ? (
                <>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Title</label>
                    <input className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" value={editing.title} onChange={e => setEditing({ ...editing, title: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Content</label>
                    <textarea className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" rows={4} value={editing.content} onChange={e => setEditing({ ...editing, content: e.target.value })} />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Name</label>
                    <input className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" value={editing.name} onChange={e => setEditing({ ...editing, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Description</label>
                    <textarea className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" rows={2} value={editing.description} onChange={e => setEditing({ ...editing, description: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-1">Price</label>
                    <input type="number" className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-800" value={editing.price} onChange={e => setEditing({ ...editing, price: e.target.value })} />
                  </div>
                </>
              )}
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
            <h2 className="text-xl font-bold mb-4 text-red-600">Delete {type === 'blog' ? 'Blog' : 'Merch'}</h2>
            <p>Are you sure you want to delete <b>{type === 'blog' ? deleting.title : deleting.name}</b>?</p>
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