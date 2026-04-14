"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  PlusCircle,
  KeyRound,
  Camera,
  Users,
  Crown,
  Calendar,
  MapPin,
  ChevronRight,
  Image as ImageIcon,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import Navbar from "@/components/Navbar";
import EventStories from "@/components/EventStories";

const roleConfig = {
  host: { label: "Hosting", icon: Crown, color: "text-accent", bg: "bg-accent/10", border: "border-accent/20" },
  photographer: { label: "Shooting", icon: Camera, color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/20" },
  attendee: { label: "Attending", icon: Users, color: "text-purple-400", bg: "bg-purple-400/10", border: "border-purple-400/20" },
} as const;

export default function DashboardPage() {
  const router = useRouter();
  const { isAuthenticated, user, getMyEvents, getEventStats } = useAppStore();

  if (!isAuthenticated) {
    router.push("/auth/login");
    return null;
  }

  const hosting = getMyEvents("host");
  const shooting = getMyEvents("photographer");
  const attending = getMyEvents("attendee");

  const sections = [
    { role: "host" as const, items: hosting },
    { role: "photographer" as const, items: shooting },
    { role: "attendee" as const, items: attending },
  ];

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />

      <main className="pt-16 md:pt-20 pb-20 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-text-primary mb-1">
              Welcome back, {user?.name?.split(" ")[0]}
            </h1>
            <p className="text-text-secondary">
              Your events at a glance
            </p>
          </div>

          {/* Stories */}
          <EventStories />

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3 mb-10">
            <Link
              href="/events/create"
              className="flex items-center gap-3 bg-accent/10 border border-accent/20 rounded-xl p-4 hover:bg-accent/15 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center">
                <PlusCircle size={20} className="text-accent" />
              </div>
              <div>
                <p className="font-semibold text-text-primary text-sm">Create Event</p>
                <p className="text-xs text-text-muted">Host a new event</p>
              </div>
            </Link>
            <Link
              href="/events/join"
              className="flex items-center gap-3 bg-bg-card border border-border rounded-xl p-4 hover:border-accent/20 transition-colors"
            >
              <div className="w-10 h-10 rounded-lg bg-bg-input flex items-center justify-center">
                <KeyRound size={20} className="text-text-secondary" />
              </div>
              <div>
                <p className="font-semibold text-text-primary text-sm">Join Event</p>
                <p className="text-xs text-text-muted">Enter event code</p>
              </div>
            </Link>
          </div>

          {/* Event Sections by Role */}
          {sections.map(({ role, items }) => {
            const config = roleConfig[role];
            if (items.length === 0) return null;

            return (
              <section key={role} className="mb-10">
                <div className="flex items-center gap-2 mb-4">
                  <div className={`w-8 h-8 rounded-lg ${config.bg} flex items-center justify-center`}>
                    <config.icon size={16} className={config.color} />
                  </div>
                  <h2 className="text-lg font-bold text-text-primary">
                    {config.label}
                  </h2>
                  <span className="text-sm text-text-muted">({items.length})</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {items.map(({ event }) => {
                    const stats = getEventStats(event.id);
                    const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    });

                    return (
                      <Link
                        key={event.id}
                        href={`/events/${event.id}`}
                        className={`group bg-bg-card border ${config.border} rounded-2xl overflow-hidden hover:shadow-lg transition-all`}
                      >
                        <div className="relative h-36 overflow-hidden">
                          <img
                            src={event.coverImage}
                            alt={event.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 to-transparent" />
                          <div className="absolute top-3 left-3">
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${config.bg} ${config.color}`}>
                              {config.label}
                            </span>
                          </div>
                          <div className="absolute top-3 right-3 bg-bg-primary/70 backdrop-blur-sm text-text-primary text-xs font-medium px-2.5 py-1 rounded-full capitalize">
                            {event.type}
                          </div>
                        </div>

                        <div className="p-4">
                          <h3 className="font-bold text-text-primary mb-2 group-hover:text-accent transition-colors line-clamp-1">
                            {event.name}
                          </h3>
                          <div className="space-y-1.5 mb-3">
                            <p className="text-xs text-text-secondary flex items-center gap-1.5">
                              <Calendar size={12} className="text-accent shrink-0" />
                              {formattedDate} &middot; {event.time}
                            </p>
                            <p className="text-xs text-text-secondary flex items-center gap-1.5">
                              <MapPin size={12} className="text-accent shrink-0" />
                              <span className="truncate">{event.location}</span>
                            </p>
                          </div>

                          <div className="flex items-center justify-between pt-3 border-t border-border">
                            <div className="flex items-center gap-3 text-xs text-text-muted">
                              <span className="flex items-center gap-1">
                                <ImageIcon size={11} /> {stats.photos}
                              </span>
                              <span className="flex items-center gap-1">
                                <Users size={11} /> {stats.attendees}
                              </span>
                              <span className="flex items-center gap-1">
                                <Camera size={11} /> {stats.photographers}
                              </span>
                            </div>
                            <ChevronRight size={14} className="text-text-muted" />
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {/* Empty State */}
          {hosting.length === 0 && shooting.length === 0 && attending.length === 0 && (
            <div className="text-center py-20">
              <Camera size={64} className="mx-auto text-text-muted mb-4" />
              <h2 className="text-xl font-bold text-text-primary mb-2">No events yet</h2>
              <p className="text-text-secondary mb-6">Create your first event or join one with a code.</p>
              <div className="flex gap-3 justify-center">
                <Link href="/events/create" className="bg-accent text-on-accent px-6 py-3 rounded-xl font-semibold hover:bg-accent-hover transition-colors text-sm">
                  Create Event
                </Link>
                <Link href="/events/join" className="border border-border text-text-primary px-6 py-3 rounded-xl font-semibold hover:border-accent/30 transition-colors text-sm">
                  Join Event
                </Link>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
