"use client";

import Link from "next/link";
import {
  User,
  Crown,
  Camera,
  Users,
  Settings,
  LogOut,
  Edit3,
  ChevronRight,
  CreditCard,
  Shield,
  Bell,
  ScanFace,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import Navbar from "@/components/Navbar";

export default function ProfilePage() {
  const { user, isAuthenticated, logout, getMyEvents } = useAppStore();

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-bg-primary">
        <Navbar />
        <div className="pt-16 md:pt-20 flex items-center justify-center min-h-[60vh]">
          <div className="text-center px-4">
            <User size={64} className="mx-auto text-text-muted mb-4" />
            <h1 className="text-2xl font-bold text-text-primary mb-2">Your Profile</h1>
            <p className="text-text-secondary mb-6">Sign in to view and manage your profile</p>
            <Link href="/auth/login" className="bg-accent text-on-accent px-6 py-3 rounded-xl font-semibold hover:bg-accent-hover transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const hosting = getMyEvents("host");
  const shooting = getMyEvents("photographer");
  const attending = getMyEvents("attendee");

  const menuItems = [
    { icon: Crown, label: "My Hosted Events", href: "/dashboard", count: hosting.length, color: "text-accent" },
    { icon: Camera, label: "My Photography Events", href: "/dashboard", count: shooting.length, color: "text-blue-400" },
    { icon: Users, label: "My Attendee Events", href: "/dashboard", count: attending.length, color: "text-purple-400" },
  ];

  const settingsItems = [
    { icon: CreditCard, label: "Payout Settings", href: "#", detail: user.payoutMethod || "Not set" },
    { icon: ScanFace, label: "Facial Data Management", href: "#", detail: "Manage per-event data" },
    { icon: Bell, label: "Notification Preferences", href: "#" },
    { icon: Shield, label: "Privacy & Security", href: "#" },
    { icon: Settings, label: "Account Settings", href: "#" },
  ];

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />

      <main className="pt-16 md:pt-20 pb-20 md:pb-8">
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-8">
          {/* Profile Card */}
          <div className="bg-bg-card border border-border rounded-2xl p-6 md:p-8 mb-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center text-accent text-2xl font-bold shrink-0">
                {user.name.charAt(0)}
              </div>
              <div className="flex-1 text-center sm:text-left">
                <h1 className="text-xl font-bold text-text-primary mb-1">{user.name}</h1>
                <p className="text-sm text-text-secondary mb-1">{user.email}</p>
                <p className="text-sm text-text-muted max-w-sm">{user.bio}</p>
              </div>
              <button className="p-2 bg-bg-input border border-border rounded-xl text-text-secondary hover:text-accent transition-colors">
                <Edit3 size={18} />
              </button>
            </div>

            {/* Role Stats */}
            <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-border">
              <div className="text-center">
                <p className="text-lg font-bold text-accent">{hosting.length}</p>
                <p className="text-xs text-text-muted">Hosting</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-blue-400">{shooting.length}</p>
                <p className="text-xs text-text-muted">Shooting</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-purple-400">{attending.length}</p>
                <p className="text-xs text-text-muted">Attending</p>
              </div>
            </div>
          </div>

          {/* Events Menu */}
          <div className="bg-bg-card border border-border rounded-2xl overflow-hidden mb-6">
            {menuItems.map((item, idx) => (
              <Link key={item.label} href={item.href} className={`flex items-center gap-4 p-4 hover:bg-bg-input transition-colors ${idx < menuItems.length - 1 ? "border-b border-border" : ""}`}>
                <div className="w-10 h-10 rounded-lg bg-bg-input flex items-center justify-center">
                  <item.icon size={18} className={item.color} />
                </div>
                <span className="flex-1 font-medium text-text-primary text-sm">{item.label}</span>
                <span className="text-sm text-text-muted mr-2">{item.count}</span>
                <ChevronRight size={18} className="text-text-muted" />
              </Link>
            ))}
          </div>

          {/* Settings */}
          <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3 px-1">Settings</h2>
          <div className="bg-bg-card border border-border rounded-2xl overflow-hidden mb-6">
            {settingsItems.map((item, idx) => (
              <Link key={item.label} href={item.href} className={`flex items-center gap-4 p-4 hover:bg-bg-input transition-colors ${idx < settingsItems.length - 1 ? "border-b border-border" : ""}`}>
                <div className="w-10 h-10 rounded-lg bg-bg-input flex items-center justify-center">
                  <item.icon size={18} className="text-text-secondary" />
                </div>
                <div className="flex-1">
                  <span className="font-medium text-text-primary text-sm block">{item.label}</span>
                  {item.detail && <span className="text-xs text-text-muted">{item.detail}</span>}
                </div>
                <ChevronRight size={18} className="text-text-muted" />
              </Link>
            ))}
          </div>

          {/* Logout */}
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 py-3 bg-bg-card border border-border rounded-xl text-danger font-medium hover:bg-danger/5 transition-colors"
          >
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </main>
    </div>
  );
}
