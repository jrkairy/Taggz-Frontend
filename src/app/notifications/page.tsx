"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Bell, Camera, ScanFace, Download, Users, Check } from "lucide-react";
import { useAppStore } from "@/lib/store";
import Navbar from "@/components/Navbar";

const iconMap = {
  new_photos: Camera,
  photo_match: ScanFace,
  download: Download,
  join_request: Users,
  general: Bell,
};

const colorMap = {
  new_photos: "text-blue-400 bg-blue-400/10",
  photo_match: "text-purple-400 bg-purple-400/10",
  download: "text-accent bg-accent/10",
  join_request: "text-orange-400 bg-orange-400/10",
  general: "text-text-secondary bg-bg-input",
};

export default function NotificationsPage() {
  const router = useRouter();
  const { isAuthenticated, notifications, markNotificationRead, events } = useAppStore();

  if (!isAuthenticated) {
    router.push("/auth/login");
    return null;
  }

  const sorted = [...notifications].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <main className="pt-16 md:pt-20 pb-20 md:pb-8">
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-8">
          <div className="flex items-center gap-4 mb-8">
            <button onClick={() => router.back()} className="p-2 bg-bg-card border border-border rounded-xl text-text-secondary hover:text-text-primary transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-2xl font-bold text-text-primary">Notifications</h1>
          </div>

          {sorted.length === 0 ? (
            <div className="text-center py-20">
              <Bell size={64} className="mx-auto text-text-muted mb-4" />
              <h2 className="text-xl font-bold text-text-primary mb-2">No notifications</h2>
              <p className="text-text-secondary text-sm">You&apos;re all caught up!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {sorted.map((notif) => {
                const Icon = iconMap[notif.type];
                const colors = colorMap[notif.type];
                const event = events.find((e) => e.id === notif.eventId);
                const timeAgo = getTimeAgo(notif.createdAt);

                return (
                  <button
                    key={notif.id}
                    onClick={() => {
                      markNotificationRead(notif.id);
                      if (event) router.push(`/events/${event.id}`);
                    }}
                    className={`w-full flex items-start gap-4 p-4 rounded-xl text-left transition-colors ${
                      notif.read ? "bg-bg-card" : "bg-bg-card border border-accent/10"
                    } hover:bg-bg-input`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${colors}`}>
                      <Icon size={18} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${notif.read ? "text-text-secondary" : "text-text-primary font-medium"}`}>
                        {notif.message}
                      </p>
                      <p className="text-xs text-text-muted mt-1">{timeAgo}</p>
                    </div>
                    {!notif.read && (
                      <div className="w-2.5 h-2.5 rounded-full bg-accent shrink-0 mt-1.5" />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function getTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}
