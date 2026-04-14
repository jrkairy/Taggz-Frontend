"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import { ArrowLeft, KeyRound, Camera, Users, ArrowRight } from "lucide-react";
import { useAppStore } from "@/lib/store";
import type { UserRole } from "@/lib/types";
import toast from "react-hot-toast";

export default function JoinEventPage() {
  const router = useRouter();
  const { isAuthenticated, joinEvent } = useAppStore();
  const [code, setCode] = useState("");
  const [role, setRole] = useState<UserRole>("attendee");

  if (!isAuthenticated) {
    router.push("/auth/login");
    return null;
  }

  const handleJoin = () => {
    if (!code.trim()) {
      toast.error("Please enter an event code");
      return;
    }
    const event = joinEvent(code.trim(), role);
    if (!event) {
      toast.error("Invalid event code. Please check and try again.");
      return;
    }
    toast.success(`Joined "${event.name}" as ${role}!`);
    router.push(`/events/${event.id}`);
  };

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <main className="pt-16 md:pt-20 pb-20 md:pb-8">
        <div className="max-w-md mx-auto px-4 md:px-6 py-8">
          <div className="flex items-center gap-4 mb-8">
            <button onClick={() => router.back()} className="p-2 bg-bg-card border border-border rounded-xl text-text-secondary hover:text-text-primary transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-2xl font-bold text-text-primary">Join Event</h1>
          </div>

          <div className="bg-bg-card border border-border rounded-2xl p-6 space-y-6">
            {/* Event Code Input */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">Event Code</label>
              <div className="relative">
                <KeyRound size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                <input
                  type="text"
                  value={code}
                  onChange={(e) => setCode(e.target.value.toUpperCase())}
                  placeholder="Enter event code"
                  className="w-full bg-bg-input border border-border rounded-xl pl-11 pr-4 py-4 text-base text-text-primary font-mono tracking-wider text-center uppercase"
                  maxLength={20}
                />
              </div>
              <p className="text-xs text-text-muted mt-2">Ask the event host for the code</p>
            </div>

            {/* Role Selection */}
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-3">I&apos;m joining as</label>
              <div className="space-y-3">
                <button
                  onClick={() => setRole("attendee")}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                    role === "attendee"
                      ? "border-purple-400 bg-purple-400/5"
                      : "border-border hover:border-purple-400/30"
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${role === "attendee" ? "bg-purple-400/20" : "bg-bg-input"}`}>
                    <Users size={22} className={role === "attendee" ? "text-purple-400" : "text-text-muted"} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-text-primary">I&apos;m an Attendee</p>
                    <p className="text-xs text-text-muted">Find photos of yourself with face recognition</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${role === "attendee" ? "border-purple-400" : "border-border"}`}>
                    {role === "attendee" && <div className="w-2.5 h-2.5 rounded-full bg-purple-400" />}
                  </div>
                </button>

                <button
                  onClick={() => setRole("photographer")}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-left ${
                    role === "photographer"
                      ? "border-blue-400 bg-blue-400/5"
                      : "border-border hover:border-blue-400/30"
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${role === "photographer" ? "bg-blue-400/20" : "bg-bg-input"}`}>
                    <Camera size={22} className={role === "photographer" ? "text-blue-400" : "text-text-muted"} />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold text-text-primary">I&apos;m a Photographer</p>
                    <p className="text-xs text-text-muted">Upload event photos and earn from downloads</p>
                  </div>
                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${role === "photographer" ? "border-blue-400" : "border-border"}`}>
                    {role === "photographer" && <div className="w-2.5 h-2.5 rounded-full bg-blue-400" />}
                  </div>
                </button>
              </div>
            </div>

            <button
              onClick={handleJoin}
              className="w-full bg-accent text-on-accent py-4 rounded-xl font-semibold hover:bg-accent-hover transition-colors flex items-center justify-center gap-2"
            >
              Join Event <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
