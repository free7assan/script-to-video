"use client";

import { usePathname } from "next/navigation";
import { LandingNav } from "@/components/landing/LandingNav";
import { Sidebar } from "@/components/Sidebar";
import { useAuth } from "@/components/AuthProvider";

const authRoutes = new Set(["/login", "/signup"]);

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, loading } = useAuth();
  const isHome = pathname === "/";
  const isBlog = pathname === "/blog" || pathname.startsWith("/blog/");
  const isAuth = authRoutes.has(pathname);

  // Landing page renders its own nav (the Liinks-style shell).
  if (isHome) {
    return <main className="relative z-10">{children}</main>;
  }

  // Auth pages — landing nav + centered content, no sidebar
  if (isAuth) {
    return (
      <>
        <LandingNav />
        <main className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 lg:px-8 py-8 relative z-10">
          {children}
        </main>
      </>
    );
  }

  if (isBlog) {
    return (
      <>
        <LandingNav />
        <main className="relative z-10">
          {children}
        </main>
      </>
    );
  }

  // App pages — sidebar only for signed-in users. Signed-out visitors (e.g. /admin
  // renders its own login form) get the plain centered layout with no sidebar gutter.
  const showSidebar = !loading && !!user;

  if (!showSidebar) {
    return (
      <main className="relative z-10">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    );
  }

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 md:ml-56 pt-14 md:pt-0 relative z-10">
        <div className="mx-auto w-full max-w-[1120px] px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
}
