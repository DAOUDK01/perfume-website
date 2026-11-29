"use client";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [newOrdersCount, setNewOrdersCount] = useState(0);

  // Close the mobile sidebar whenever the route changes.
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isLoginPage) return;
    let cancelled = false;

    async function poll() {
      try {
        const res = await fetch("/api/admin/metrics", { cache: "no-store" });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) return;
        if (!cancelled)
          setNewOrdersCount(Number(data?.metrics?.newOrdersCount || 0));
      } catch {
        // ignore transient errors
      }
    }

    poll();
    const t = setInterval(poll, 8000);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, [isLoginPage]);

  // The login page renders on its own, without the admin shell.
  if (isLoginPage) return <>{children}</>;

  return (
    <div className="bg-gray-50 h-screen flex flex-col overflow-hidden">
      <Header setSidebarOpen={setSidebarOpen} newOrdersCount={newOrdersCount} />
      <div className="flex flex-1 min-h-0">
        <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
