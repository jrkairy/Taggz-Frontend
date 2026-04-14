"use client";

import { useState, useEffect, useCallback } from "react";
import { useAppStore } from "@/lib/store";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Download,
  Share2,
  Camera,
  Crown,
  Users,
  MapPin,
  Calendar,
  Image as ImageIcon,
} from "lucide-react";
import Link from "next/link";

const roleIcons = {
  host: Crown,
  photographer: Camera,
  attendee: Users,
};

const roleColors = {
  host: "from-[#C1F135] to-[#8BC400]",
  photographer: "from-blue-400 to-blue-600",
  attendee: "from-purple-400 to-purple-600",
};

export default function EventStories() {
  const { getEventStories } = useAppStore();
  const stories = getEventStories();

  const [activeStory, setActiveStory] = useState<number | null>(null);
  const [activePhoto, setActivePhoto] = useState(0);
  const [progress, setProgress] = useState(0);

  const currentStory = activeStory !== null ? stories[activeStory] : null;
  const totalPhotos = currentStory?.recentPhotos.length ?? 0;

  const goNext = useCallback(() => {
    if (!currentStory) return;
    if (activePhoto < totalPhotos - 1) {
      setActivePhoto((p) => p + 1);
      setProgress(0);
    } else if (activeStory !== null && activeStory < stories.length - 1) {
      setActiveStory((s) => (s ?? 0) + 1);
      setActivePhoto(0);
      setProgress(0);
    } else {
      setActiveStory(null);
    }
  }, [activePhoto, activeStory, currentStory, totalPhotos, stories.length]);

  const goPrev = useCallback(() => {
    if (activePhoto > 0) {
      setActivePhoto((p) => p - 1);
      setProgress(0);
    } else if (activeStory !== null && activeStory > 0) {
      setActiveStory((s) => (s ?? 0) - 1);
      setActivePhoto(0);
      setProgress(0);
    }
  }, [activePhoto, activeStory]);

  // Auto-advance timer
  useEffect(() => {
    if (activeStory === null) return;
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          goNext();
          return 0;
        }
        return p + 2;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [activeStory, activePhoto, goNext]);

  if (stories.length === 0) return null;

  return (
    <>
      {/* Stories Row */}
      <div className="mb-8">
        <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-3 px-1">
          Recent Photos
        </h2>
        <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-none">
          {stories.map((story, idx) => {
            const RoleIcon = roleIcons[story.role];
            const gradient = roleColors[story.role];
            const latestPhoto = story.recentPhotos[0];

            return (
              <button
                key={story.event.id}
                onClick={() => {
                  setActiveStory(idx);
                  setActivePhoto(0);
                  setProgress(0);
                }}
                className="flex flex-col items-center gap-1.5 shrink-0 group"
              >
                {/* Ring + Avatar */}
                <div className={`p-[3px] rounded-full bg-gradient-to-br ${gradient}`}>
                  <div className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-full overflow-hidden border-[3px] border-bg-primary">
                    <img
                      src={latestPhoto.thumbnailUrl}
                      alt={story.event.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </div>
                {/* Label */}
                <div className="flex items-center gap-1 max-w-[76px]">
                  <RoleIcon size={10} className="text-text-muted shrink-0" />
                  <span className="text-[11px] text-text-secondary font-medium truncate">
                    {story.event.name.split(" ")[0]}
                  </span>
                </div>
                {/* Photo count badge */}
                <span className="text-[10px] text-text-muted">
                  {story.totalNew} photos
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Story Viewer */}
      {activeStory !== null && currentStory && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center">
          {/* Progress bars */}
          <div className="absolute top-0 left-0 right-0 px-3 pt-3 flex gap-1 z-20">
            {currentStory.recentPhotos.map((_, idx) => (
              <div
                key={idx}
                className="flex-1 h-[3px] rounded-full bg-white/20 overflow-hidden"
              >
                <div
                  className="h-full bg-white rounded-full transition-all duration-100"
                  style={{
                    width:
                      idx < activePhoto
                        ? "100%"
                        : idx === activePhoto
                        ? `${progress}%`
                        : "0%",
                  }}
                />
              </div>
            ))}
          </div>

          {/* Header */}
          <div className="absolute top-6 left-0 right-0 px-4 flex items-center justify-between z-20">
            <Link
              href={`/events/${currentStory.event.id}`}
              className="flex items-center gap-3"
              onClick={() => setActiveStory(null)}
            >
              <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/30">
                <img
                  src={currentStory.event.coverImage}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-white text-sm font-semibold leading-tight">
                  {currentStory.event.name}
                </p>
                <p className="text-white/50 text-[11px] flex items-center gap-1">
                  <Calendar size={10} />
                  {new Date(
                    currentStory.recentPhotos[activePhoto].uploadedAt
                  ).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                  {" · "}
                  by {currentStory.recentPhotos[activePhoto].photographerName}
                </p>
              </div>
            </Link>
            <button
              onClick={() => setActiveStory(null)}
              className="p-2 text-white/70 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>
          </div>

          {/* Photo */}
          <div className="relative w-full h-full flex items-center justify-center px-4 md:px-20 py-20">
            <img
              src={currentStory.recentPhotos[activePhoto].url}
              alt="Story photo"
              className="max-w-full max-h-full object-contain rounded-2xl"
            />
          </div>

          {/* Left/Right tap zones */}
          <button
            onClick={goPrev}
            className="absolute left-0 top-0 bottom-0 w-1/3 z-10 cursor-pointer"
            aria-label="Previous"
          />
          <button
            onClick={goNext}
            className="absolute right-0 top-0 bottom-0 w-1/3 z-10 cursor-pointer"
            aria-label="Next"
          />

          {/* Nav arrows (desktop) */}
          <button
            onClick={goPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors hidden md:block"
          >
            <ChevronLeft size={24} />
          </button>
          <button
            onClick={goNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 bg-white/10 backdrop-blur-sm rounded-full text-white hover:bg-white/20 transition-colors hidden md:block"
          >
            <ChevronRight size={24} />
          </button>

          {/* Bottom actions */}
          <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-4 z-20">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm hover:bg-white/20 transition-colors">
              <Download size={16} /> Download
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm hover:bg-white/20 transition-colors">
              <Share2 size={16} /> Share
            </button>
            <Link
              href={`/events/${currentStory.event.id}`}
              onClick={() => setActiveStory(null)}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm hover:bg-white/20 transition-colors"
            >
              <ImageIcon size={16} /> View Event
            </Link>
          </div>

          {/* Photo counter */}
          <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-white/40 text-xs z-20">
            {activePhoto + 1} / {totalPhotos}
          </div>
        </div>
      )}
    </>
  );
}
