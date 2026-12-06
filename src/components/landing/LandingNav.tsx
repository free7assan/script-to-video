"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LogOut, LayoutDashboard, Loader2, Menu, X } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

const LINKS = [
  { href: "/#reviews", label: "Reviews" },
  { href: "/#blueprints", label: "Blueprints" },
  { href: "/#how", label: "How it works" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
];

/**
 * Public site nav (landing, blog, auth pages). Shows sign-in / get-started for
 * visitors and Dashboard / Sign out for signed-in users.
 */
export function LandingNav() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await createSupabaseBrowserClient().auth.signOut();
      router.push("/");
      router.refresh();
    } catch {}
    setSigningOut(false);
  };

  const authSlot = loading ? (
    <span className="lk-nav-loading" aria-label="Checking session">
      <Loader2 size={16} className="animate-spin" />
    </span>
  ) : user ? (
    <>
      <Link href="/dashboard" className="lk-btn lk-btn-sm">
        <LayoutDashboard size={15} />
        Dashboard
      </Link>
      <button
        type="button"
        onClick={handleLogout}
        disabled={signingOut}
        className="lk-btn lk-btn-ghost lk-btn-sm"
      >
        {signingOut ? <Loader2 size={15} className="animate-spin" /> : <LogOut size={15} />}
        Sign out
      </button>
    </>
  ) : (
    <>
      <Link href="/login" className="lk-btn lk-btn-ghost lk-btn-sm">
        Sign in
      </Link>
      <Link href="/signup?plan=free" className="lk-btn lk-btn-sm">
        Get started
      </Link>
    </>
  );

  return (
    <div className="lk-nav-wrap">
      <nav className="lk-nav" aria-label="Main">
        <Link href="/" className="lk-wordmark" style={{ fontSize: 26 }}>
          GoScript
        </Link>

        <div className="lk-nav-links">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="lk-nav-actions">{authSlot}</div>

        <button
          type="button"
          className="lk-nav-toggle"
          aria-expanded={open}
          aria-controls="lk-mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {open && (
        <div className="lk-mobile-panel" id="lk-mobile-menu">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <div className="lk-mobile-actions">
            {loading ? (
              <span className="lk-nav-loading">
                <Loader2 size={16} className="animate-spin" />
              </span>
            ) : user ? (
              <>
                <Link
                  href="/dashboard"
                  className="lk-btn lk-btn-sm"
                  onClick={() => setOpen(false)}
                >
                  <LayoutDashboard size={15} />
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={async () => {
                    setOpen(false);
                    await handleLogout();
                  }}
                  disabled={signingOut}
                  className="lk-btn lk-btn-ghost lk-btn-sm"
                >
                  {signingOut ? (
                    <Loader2 size={15} className="animate-spin" />
                  ) : (
                    <LogOut size={15} />
                  )}
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="lk-btn lk-btn-ghost lk-btn-sm"
                  onClick={() => setOpen(false)}
                >
                  Sign in
                </Link>
                <Link
                  href="/signup?plan=free"
                  className="lk-btn lk-btn-sm"
                  onClick={() => setOpen(false)}
                >
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
