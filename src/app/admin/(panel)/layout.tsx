import Link from "next/link";
import { logout } from "@/app/admin/actions";
import { AdminNav } from "@/app/admin/(panel)/AdminNav";
import "@/app/admin/admin.css";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

export default function PanelLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="admin-shell">
      <header className="admin-header">
        <div className="admin-header-inner">
          <Link href="/admin" className="admin-brand">
            <span>Portfolio</span>
            <span className="admin-badge">Admin</span>
          </Link>
          <AdminNav />
          <div className="admin-header-utils">
            <Link href="/" target="_blank" className="admin-util-link">
              View site ↗
            </Link>
            <form action={logout}>
              <button type="submit" className="admin-button admin-ghost admin-sm-btn">
                Sign out
              </button>
            </form>
          </div>
        </div>
      </header>
      <div className="admin-container">{children}</div>
    </div>
  );
}
