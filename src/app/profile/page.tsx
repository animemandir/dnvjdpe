import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { redirect } from "next/navigation";
import { useState } from "react";
import { signOut } from "next-auth/react";

export default async function ProfilePage() {
  const session = await getServerSession(authOptions);
  if (!session) return redirect("/login");

  // Render a client component for the form
  return <ProfileClient user={session.user} />;
}

function ProfileClient({ user }: { user: { id: string; name?: string | null; email?: string | null } }) {
  const [name, setName] = useState(user.name || "");
  const [password, setPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess("");
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/user/update-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, password }),
      });
      const data = await res.json();
      if (!res.ok) setError(data.error || "Update failed");
      else setSuccess("Profile updated!");
    } catch {
      setError("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete your account? This cannot be undone.")) return;
    setDeleting(true);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/user/delete-account", { method: "POST" });
      if (!res.ok) throw new Error("Failed to delete account");
      setSuccess("Account deleted. Redirecting...");
      setTimeout(() => {
        signOut({ callbackUrl: "/" });
      }, 1200);
    } catch {
      setError("Failed to delete account.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: "2rem auto", padding: 24, border: "1px solid #eee", borderRadius: 8 }}>
      <h2 style={{ textAlign: "center" }}>Your Profile</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          autoComplete="name"
        />
        <input
          type="email"
          value={user.email || ""}
          disabled
        />
        <input
          type="password"
          placeholder="New Password (leave blank to keep current)"
          value={password}
          onChange={e => setPassword(e.target.value)}
          autoComplete="new-password"
        />
        <button type="submit" disabled={loading} style={{ padding: 8 }}>
          {loading ? "Saving..." : "Save Changes"}
        </button>
      </form>
      {success && <div style={{ color: "green", marginTop: 8 }}>{success}</div>}
      {error && <div style={{ color: "red", marginTop: 8 }}>{error}</div>}
      <button onClick={handleDelete} disabled={deleting} style={{ marginTop: 24, color: "white", background: "#e53e3e", border: 0, borderRadius: 4, padding: 10, width: "100%" }}>
        {deleting ? "Deleting..." : "Delete Account"}
      </button>
    </div>
  );
} 