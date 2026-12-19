"use client";

import "@/app/admin/admin.css";

export default function AdminError({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <main className="admin-shell admin-login-wrap">
      <div className="admin-login-card">
        <h1>Admin couldn&apos;t load</h1>
        <p className="admin-alert" role="alert">
          {error.message || "Something went wrong."} (Usually the database is unreachable. Check
          DATABASE_URL and that the Supabase project is running.)
        </p>
        <button type="button" className="admin-button admin-full-btn" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  );
}
