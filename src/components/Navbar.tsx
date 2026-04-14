"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  PlusCircle,
  KeyRound,
  User,
  Bell,
  LogOut,
  Menu,
  X,
  ScanFace,
} from "lucide-react";
import { useState } from "react";
import { useAppStore } from "@/lib/store";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/my-photos", label: "My Photos", icon: ScanFace },
  { href: "/events/create", label: "Create", icon: PlusCircle },
  { href: "/events/join", label: "Join", icon: KeyRound },
  { href: "/profile", label: "Profile", icon: User },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isAuthenticated, user, logout, getUnreadCount } = useAppStore();
  const unread = getUnreadCount();

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-secondary/80 backdrop-blur-xl border-b border-border hidden md:block">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-on-accent font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-xl text-text-primary">Taggz</span>
          </Link>

          {isAuthenticated && (
            <div className="flex items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                      isActive
                        ? "bg-accent/10 text-accent"
                        : "text-text-secondary hover:text-text-primary hover:bg-bg-card"
                    }`}
                  >
                    <item.icon size={18} />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link href="/notifications" className="relative p-2 text-text-secondary hover:text-text-primary transition-colors">
                  <Bell size={20} />
                  {unread > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                      {unread}
                    </span>
                  )}
                </Link>
                <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-semibold text-sm">
                  {user?.name?.charAt(0) || "U"}
                </div>
                <button onClick={logout} className="text-text-secondary hover:text-danger transition-colors" title="Logout">
                  <LogOut size={18} />
                </button>
              </>
            ) : (
              <Link
                href="/auth/login"
                className="bg-accent text-on-accent px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent-hover transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Tab Bar */}
      {isAuthenticated && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-bg-secondary/95 backdrop-blur-xl border-t border-border md:hidden">
          <div className="flex items-center justify-around h-16 px-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg transition-all ${
                    isActive ? "text-accent" : "text-text-muted"
                  }`}
                >
                  <item.icon size={20} />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>
        </nav>
      )}

      {/* Mobile Top Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-bg-secondary/80 backdrop-blur-xl border-b border-border md:hidden">
        <div className="flex items-center justify-between px-4 h-14">
          <Link href={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-on-accent font-bold text-xs">T</span>
            </div>
            <span className="font-bold text-lg text-text-primary">Taggz</span>
          </Link>
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <Link href="/notifications" className="relative p-2 text-text-secondary">
                <Bell size={20} />
                {unread > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                    {unread}
                  </span>
                )}
              </Link>
            )}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="p-2 text-text-secondary">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-bg-primary/95 backdrop-blur-sm md:hidden pt-16" onClick={() => setMobileOpen(false)}>
          <div className="p-6 space-y-2">
            {isAuthenticated ? (
              <>
                <div className="flex items-center gap-3 p-4 bg-bg-card rounded-xl mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-semibold">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">{user?.name}</p>
                    <p className="text-sm text-text-secondary">{user?.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="w-full text-left p-3 rounded-lg text-danger hover:bg-bg-card transition-colors flex items-center gap-3"
                >
                  <LogOut size={18} />
                  Sign Out
                </button>
              </>
            ) : (
              <div className="space-y-2">
                <Link href="/auth/login" className="block w-full text-center bg-accent text-on-accent p-3 rounded-lg font-semibold" onClick={() => setMobileOpen(false)}>
                  Sign In
                </Link>
                <Link href="/auth/signup" className="block w-full text-center border border-accent text-accent p-3 rounded-lg font-semibold" onClick={() => setMobileOpen(false)}>
                  Create Account
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
