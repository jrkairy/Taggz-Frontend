"use client";

import Link from "next/link";
import { Camera, Users, ScanFace, ArrowRight, Sparkles, Shield, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-secondary/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-on-accent font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-xl text-text-primary">Taggz</span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="text-text-secondary hover:text-text-primary text-sm font-medium transition-colors px-3 py-2">
              Sign In
            </Link>
            <Link href="/auth/signup" className="bg-accent text-on-accent px-4 py-2 rounded-lg text-sm font-semibold hover:bg-accent-hover transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--accent)_0%,_transparent_50%)] opacity-5" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-accent/10 text-accent text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            <Sparkles size={14} />
            AI-Powered Event Photos
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-text-primary mb-6 leading-tight">
            Every Photo.<br />
            <span className="text-accent">Every Face.</span><br />
            Instantly Found.
          </h1>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed">
            Host events, upload photos, and let AI match every attendee to their pictures.
            No more scrolling through thousands of photos to find yours.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/auth/signup" className="bg-accent text-on-accent px-8 py-4 rounded-xl font-semibold hover:bg-accent-hover transition-colors text-base flex items-center justify-center gap-2">
              Create Your First Event <ArrowRight size={18} />
            </Link>
            <Link href="/auth/login" className="border border-border text-text-primary px-8 py-4 rounded-xl font-semibold hover:border-accent/30 transition-colors text-base">
              Join an Event
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-bg-secondary/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary text-center mb-4">
            Three Roles, One Platform
          </h2>
          <p className="text-text-secondary text-center max-w-xl mx-auto mb-12">
            The same account works differently depending on your role in each event.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Users,
                title: "Host",
                desc: "Create events, share codes, set pricing, and manage everything from your dashboard.",
                color: "text-accent",
                bg: "bg-accent/10",
              },
              {
                icon: Camera,
                title: "Photographer",
                desc: "Join events with a code, upload your shots, and earn from downloads.",
                color: "text-blue-400",
                bg: "bg-blue-400/10",
              },
              {
                icon: ScanFace,
                title: "Attendee",
                desc: "Scan your face once, and AI finds every photo you appear in. Instantly.",
                color: "text-purple-400",
                bg: "bg-purple-400/10",
              },
            ].map((role) => (
              <div key={role.title} className="bg-bg-card border border-border rounded-2xl p-6 hover:border-accent/20 transition-all">
                <div className={`w-12 h-12 rounded-xl ${role.bg} flex items-center justify-center mb-4`}>
                  <role.icon size={24} className={role.color} />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{role.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{role.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: ScanFace, title: "AI Face Matching", desc: "One selfie scan per event. Every photo of you surfaces automatically." },
              { icon: Shield, title: "Privacy First", desc: "Facial data is scoped to each event and never shared across events." },
              { icon: Zap, title: "Instant Access", desc: "No more hunting. Get notified the moment new photos of you are uploaded." },
            ].map((f) => (
              <div key={f.title} className="text-center p-6">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mx-auto mb-4">
                  <f.icon size={28} className="text-accent" />
                </div>
                <h3 className="text-base font-bold text-text-primary mb-2">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center bg-bg-card border border-border rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
            Ready to try Taggz?
          </h2>
          <p className="text-text-secondary mb-8">
            Create your account in seconds and set up your first event today.
          </p>
          <Link href="/auth/signup" className="inline-flex items-center gap-2 bg-accent text-on-accent px-8 py-4 rounded-xl font-semibold hover:bg-accent-hover transition-colors">
            Get Started Free <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-accent flex items-center justify-center">
              <span className="text-on-accent font-bold text-xs">T</span>
            </div>
            <span className="font-semibold text-text-primary">Taggz</span>
          </div>
          <p className="text-text-muted text-sm">&copy; 2026 Taggz. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
