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
import ThemeToggle from "./ThemeToggle";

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
          <Link href={isAuthenticated ? "/dashboard" : "/"} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-on-accent font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-xl text-text-primary tracking-tight">Taggz</span>
          </Link>

          {isAuthenticated && (
            <div className="flex items-center gap-0.5">
              {navItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-accent text-on-accent shadow-sm"
                        : "text-text-secondary hover:text-text-primary hover:bg-bg-input"
                    }`}
                  >
                    <item.icon size={16} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}

          <div className="flex items-center gap-2">
            <ThemeToggle />
            {isAuthenticated ? (
              <>
                <Link href="/notifications" className="relative p-2 text-text-secondary hover:text-text-primary transition-colors">
                  <Bell size={19} />
                  {unread > 0 && (
                    <span className="absolute top-0.5 right-0.5 w-4 h-4 bg-danger text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                      {unread}
                    </span>
                  )}
                </Link>
                <Link href="/profile" className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent font-semibold text-sm hover:bg-accent/30 transition-colors">
                  {user?.name?.charAt(0) || "U"}
                </Link>
                <button onClick={logout} className="p-2 text-text-muted hover:text-danger transition-colors" title="Logout">
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <Link
                href="/auth/login"
                className="bg-accent text-on-accent px-5 py-2 rounded-full text-sm font-semibold hover:bg-accent-hover transition-colors"
              >
                Sign In
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Tab Bar */}
      {isAuthenticated && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 bg-bg-secondary/95 backdrop-blur-xl border-t border-border md:hidden safe-area-bottom">
          <div className="flex items-center justify-around h-16 px-1">
            {navItems.slice(0, 5).map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex flex-col items-center gap-0.5 px-2 py-1.5 min-w-[52px] transition-all duration-200 ${
                    isActive ? "text-accent" : "text-text-muted"
                  }`}
                >
                  <item.icon size={20} strokeWidth={isActive ? 2.5 : 1.8} />
                  <span className="text-[10px] font-medium leading-none">{item.label}</span>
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
            <span className="font-bold text-lg text-text-primary tracking-tight">Taggz</span>
          </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle size={18} />
            {isAuthenticated && (
              <Link href="/notifications" className="relative p-2 text-text-secondary">
                <Bell size={19} />
                {unread > 0 && (
                  <span className="absolute top-0.5 right-0.5 w-3.5 h-3.5 bg-danger text-white text-[8px] font-bold rounded-full flex items-center justify-center">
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
        <div
          className="fixed inset-0 z-40 md:hidden pt-14"
          style={{ background: "var(--overlay)" }}
          onClick={() => setMobileOpen(false)}
        >
          <div className="p-5 space-y-3" onClick={(e) => e.stopPropagation()}>
            {isAuthenticated ? (
              <>
                <Link href="/profile" onClick={() => setMobileOpen(false)} className="flex items-center gap-3 p-4 bg-bg-card rounded-2xl border border-border">
                  <div className="w-11 h-11 rounded-full bg-accent/20 flex items-center justify-center text-accent font-semibold text-base">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                  <div>
                    <p className="font-semibold text-text-primary">{user?.name}</p>
                    <p className="text-sm text-text-muted">{user?.email}</p>
                  </div>
                </Link>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="w-full text-left p-3 rounded-xl text-danger hover:bg-danger/10 transition-colors flex items-center gap-3 font-medium"
                >
                  <LogOut size={18} />
                  Sign Out
                </button>
              </>
            ) : (
              <div className="space-y-3">
                <Link href="/auth/login" className="block w-full text-center bg-accent text-on-accent p-3.5 rounded-full font-semibold text-sm" onClick={() => setMobileOpen(false)}>
                  Sign In
                </Link>
                <Link href="/auth/signup" className="block w-full text-center border-2 border-accent text-accent p-3.5 rounded-full font-semibold text-sm" onClick={() => setMobileOpen(false)}>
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
