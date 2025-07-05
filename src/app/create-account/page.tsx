export default function CreateAccount() {
  return (
    <main className="pt-20 min-h-[80vh] flex flex-col items-center bg-gradient-to-b from-white to-gray-100 dark:from-black dark:to-gray-900 p-8">
      <section className="w-full max-w-md bg-white dark:bg-gray-800 rounded-lg shadow p-8">
        <h1 className="text-3xl font-bold mb-6 text-center">Create Account</h1>
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-1">Name</label>
            <input type="text" className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900" placeholder="Your Name" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Email</label>
            <input type="email" className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900" placeholder="you@email.com" />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Password</label>
            <input type="password" className="w-full px-3 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900" placeholder="Password" />
          </div>
          <button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded font-semibold transition">Create Account</button>
        </form>
        <div className="text-center mt-4">
          <a href="/login" className="text-blue-600 hover:underline">Already have an account? Login</a>
        </div>
      </section>
    </main>
  );
} 