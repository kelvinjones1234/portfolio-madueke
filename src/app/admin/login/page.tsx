import Link from "next/link";
import { ActionForm } from "@/app/admin/ActionForm";
import { login } from "@/app/admin/actions";
import { adminPassword } from "@/lib/adminAuth";
import "@/app/admin/admin.css";

export const metadata = { title: "Admin sign in", robots: { index: false, follow: false } };

export default function LoginPage() {
  const configured = adminPassword() !== null;

  return (
    <main className="admin-shell admin-login-wrap">
      <div className="admin-login-card">
        <div className="admin-login-head">
          <div className="admin-brand admin-login-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.svg"
              alt=""
              width={34}
              height={34}
              className="admin-brand-logo"
              draggable={false}
            />
            <span>Portfolio</span>
            <span className="admin-badge">Admin</span>
          </div>
          <h1>Sign in</h1>
          <p className="admin-note">Enter your admin password to manage portfolio content.</p>
        </div>

        {!configured && (
          <p className="admin-alert" role="alert">
            <code>ADMIN_PASSWORD</code> is not set. Add it to <code>.env</code> and restart the
            server to sign in.
          </p>
        )}

        <ActionForm
          action={login}
          submitLabel="Sign in"
          pendingLabel="Signing in…"
          buttonClassName="admin-button admin-full-btn"
        >
          <label className="admin-field">
            <span>Password</span>
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              required
            />
          </label>
        </ActionForm>

        <div className="admin-login-foot">
          <Link href="/" className="admin-util-link">
            ← Back to portfolio
          </Link>
        </div>
      </div>
    </main>
  );
}
