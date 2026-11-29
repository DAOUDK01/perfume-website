"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import {
  BarChart3,
  Package,
  Users,
  ShoppingCart,
  LogOut,
  Settings,
  Image as ImageIcon,
  X,
} from "lucide-react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: BarChart3 },
  { href: "/admin/products", label: "Products", icon: Package },
  { href: "/admin/orders", label: "Orders", icon: ShoppingCart },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/content", label: "Site Content", icon: ImageIcon },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function Sidebar({
  sidebarOpen,
  setSidebarOpen,
}: {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch {
      // Continue with the client redirect even if logout request fails.
    }

    router.push("/admin/login");
  };

  return (
    <>
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-black/70 transition-opacity ${sidebarOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
        onClick={() => setSidebarOpen(false)}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 shrink-0 bg-white border-r border-gray-200 transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:static lg:inset-auto lg:translate-x-0 transition-transform duration-300 shadow-xl lg:shadow-none`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-200 flex items-center justify-between">
            <h1 className="text-2xl font-light text-gray-900">
              <span className="logo">e&apos;eora</span> Admin
            </h1>
            <button
              type="button"
              className="lg:hidden p-2 -mr-2 rounded-xl text-gray-500 hover:bg-gray-100 hover:text-gray-900"
              onClick={() => setSidebarOpen(false)}
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/admin"
                  ? pathname === "/admin"
                  : pathname === item.href ||
                    pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${isActive ? "bg-gray-900 text-white shadow-lg" : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"}`}
                >
                  <Icon className="w-5 h-5 mr-3 shrink-0 group-hover:scale-110 transition-transform" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center px-4 py-3 text-red-500 hover:bg-gray-100 hover:text-red-600 rounded-xl transition-all duration-200 group"
            >
              <LogOut className="w-5 h-5 mr-3 group-hover:rotate-180 transition-transform" />
              Logout
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
