"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ScanFace,
  Download,
  Share2,
  Calendar,
  MapPin,
  ChevronRight,
  Image as ImageIcon,
  Filter,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import Navbar from "@/components/Navbar";

export default function MyPhotosPage() {
  const router = useRouter();
  const { isAuthenticated, getAllMyMatchedPhotos, events } = useAppStore();
  const [filterEvent, setFilterEvent] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"grid" | "by-event">("by-event");

  if (!isAuthenticated) {
    router.push("/auth/login");
    return null;
  }

  const allMatched = getAllMyMatchedPhotos();

  const filtered = filterEvent === "all"
    ? allMatched
    : allMatched.filter((m) => m.event.id === filterEvent);

  // Group by event
  const grouped = filtered.reduce<Record<string, { event: typeof allMatched[0]["event"]; photos: typeof allMatched[0]["photo"][] }>>((acc, { photo, event }) => {
    if (!acc[event.id]) {
      acc[event.id] = { event, photos: [] };
    }
    acc[event.id].photos.push(photo);
    return acc;
  }, {});

  // Unique events that have matched photos
  const eventsWithPhotos = [...new Map(allMatched.map((m) => [m.event.id, m.event])).values()];

  const totalPhotos = allMatched.length;

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />

      <main className="pt-16 md:pt-20 pb-20 md:pb-8">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-text-primary flex items-center gap-3">
                <ScanFace size={28} className="text-purple-400" />
                My Photos
              </h1>
              <p className="text-text-secondary mt-1">
                Photos of you found by AI face recognition across all your events
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-purple-400/10 border border-purple-400/20 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold text-purple-400">{totalPhotos}</p>
                <p className="text-xs text-text-muted">Photos Found</p>
              </div>
              <div className="bg-bg-card border border-border rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-bold text-text-primary">{eventsWithPhotos.length}</p>
                <p className="text-xs text-text-muted">Events</p>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 w-full sm:w-auto">
              <button
                onClick={() => setFilterEvent("all")}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  filterEvent === "all"
                    ? "bg-purple-400 text-white"
                    : "bg-bg-card border border-border text-text-secondary hover:text-text-primary"
                }`}
              >
                All Events
              </button>
              {eventsWithPhotos.map((evt) => (
                <button
                  key={evt.id}
                  onClick={() => setFilterEvent(evt.id)}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    filterEvent === evt.id
                      ? "bg-purple-400 text-white"
                      : "bg-bg-card border border-border text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {evt.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 ml-auto bg-bg-card border border-border rounded-xl p-1 shrink-0">
              <button
                onClick={() => setViewMode("by-event")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  viewMode === "by-event" ? "bg-accent text-on-accent" : "text-text-muted"
                }`}
              >
                By Event
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  viewMode === "grid" ? "bg-accent text-on-accent" : "text-text-muted"
                }`}
              >
                Grid
              </button>
            </div>
          </div>

          {/* Empty State */}
          {totalPhotos === 0 && (
            <div className="text-center py-20">
              <ScanFace size={72} className="mx-auto text-text-muted mb-4" />
              <h2 className="text-xl font-bold text-text-primary mb-2">No photos found yet</h2>
              <p className="text-text-secondary text-sm mb-6 max-w-md mx-auto">
                Join events as an attendee and complete face enrollment to let AI find photos of you automatically.
              </p>
              <Link href="/events/join" className="bg-purple-400 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-500 transition-colors">
                Join an Event
              </Link>
            </div>
          )}

          {/* By Event View */}
          {totalPhotos > 0 && viewMode === "by-event" && (
            <div className="space-y-8">
              {Object.values(grouped).map(({ event, photos }) => {
                const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                });

                return (
                  <section key={event.id}>
                    {/* Event header */}
                    <Link
                      href={`/events/${event.id}`}
                      className="flex items-center gap-4 mb-4 group"
                    >
                      <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                        <img src={event.coverImage} alt={event.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-text-primary group-hover:text-accent transition-colors truncate">
                          {event.name}
                        </h3>
                        <div className="flex items-center gap-3 text-xs text-text-muted">
                          <span className="flex items-center gap-1">
                            <Calendar size={11} /> {formattedDate}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={11} /> {event.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <ImageIcon size={11} /> {photos.length} photos
                          </span>
                        </div>
                      </div>
                      <ChevronRight size={18} className="text-text-muted shrink-0" />
                    </Link>

                    {/* Photo grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                      {photos.map((photo) => (
                        <div key={photo.id} className="group relative aspect-square rounded-xl overflow-hidden bg-bg-card border border-border">
                          <img
                            src={photo.thumbnailUrl}
                            alt="Photo of you"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                          <div className="absolute bottom-0 left-0 right-0 p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="flex items-center gap-1.5">
                              <button className="p-1.5 bg-bg-primary/70 backdrop-blur-sm rounded-lg text-text-primary hover:text-accent transition-colors">
                                <Download size={13} />
                              </button>
                              <button className="p-1.5 bg-bg-primary/70 backdrop-blur-sm rounded-lg text-text-primary hover:text-accent transition-colors">
                                <Share2 size={13} />
                              </button>
                            </div>
                          </div>
                          {photo.downloads > 0 && (
                            <div className="absolute top-2 right-2 bg-bg-primary/70 backdrop-blur-sm text-text-primary text-[10px] font-medium px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                              <Download size={9} /> {photo.downloads}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </section>
                );
              })}
            </div>
          )}

          {/* Grid View */}
          {totalPhotos > 0 && viewMode === "grid" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
              {filtered.map(({ photo, event }) => (
                <div key={photo.id} className="group relative aspect-square rounded-xl overflow-hidden bg-bg-card border border-border">
                  <img
                    src={photo.thumbnailUrl}
                    alt="Photo of you"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-2.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-[10px] text-text-secondary truncate mb-1">{event.name}</p>
                    <div className="flex items-center gap-1.5">
                      <button className="p-1.5 bg-bg-primary/70 backdrop-blur-sm rounded-lg text-text-primary hover:text-accent transition-colors">
                        <Download size={13} />
                      </button>
                      <button className="p-1.5 bg-bg-primary/70 backdrop-blur-sm rounded-lg text-text-primary hover:text-accent transition-colors">
                        <Share2 size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
