"use client";

import Link from "next/link";
import { Camera, Users, ScanFace, ArrowRight, Sparkles, Shield, Zap, Upload, BarChart3, Globe } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-secondary/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <span className="text-on-accent font-bold text-sm">T</span>
            </div>
            <span className="font-bold text-xl text-text-primary tracking-tight">Taggz</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link href="/auth/login" className="text-text-secondary hover:text-text-primary text-sm font-medium transition-colors px-3 py-2 hidden sm:block">
              Sign In
            </Link>
            <Link href="/auth/signup" className="bg-accent text-on-accent px-5 py-2 rounded-full text-sm font-semibold hover:bg-accent-hover transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 pb-12 md:pt-36 md:pb-20 px-4 md:px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--accent)_0%,_transparent_60%)] opacity-[0.04]" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-accent-soft text-accent text-sm font-semibold px-4 py-1.5 rounded-full mb-6 border border-accent/15">
            <Sparkles size={14} />
            AI-Powered Event Photos
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-text-primary mb-6 leading-[1.08] tracking-tight">
            Every Photo.
            <br />
            <span className="text-accent">Every Face.</span>
            <br />
            Instantly Found.
          </h1>
          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Host events, upload photos, and let AI match every attendee to their pictures.
            No more scrolling through thousands of photos.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/auth/signup" className="bg-accent text-on-accent px-8 py-4 rounded-full font-semibold hover:bg-accent-hover transition-all hover:shadow-lg hover:shadow-accent/20 text-base flex items-center justify-center gap-2">
              Create Your First Event <ArrowRight size={18} />
            </Link>
            <Link href="/auth/login" className="border-2 border-border text-text-primary px-8 py-4 rounded-full font-semibold hover:border-accent/40 hover:bg-bg-card transition-all text-base">
              Join an Event
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works - Steps */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-accent font-semibold text-sm text-center mb-3 tracking-wide uppercase">How it works</p>
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary text-center mb-4 tracking-tight">
            Three simple steps
          </h2>
          <p className="text-text-secondary text-center max-w-lg mx-auto mb-14">
            From event creation to instant photo delivery in minutes.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", icon: Camera, title: "Host creates event", desc: "Set up your event in seconds. Get a unique code to share with photographers and attendees." },
              { step: "02", icon: Upload, title: "Photographers upload", desc: "Join with the event code and bulk upload photos. AI processes faces in the background." },
              { step: "03", icon: ScanFace, title: "Attendees find photos", desc: "One selfie scan. AI matches you across every photo. Your gallery is ready instantly." },
            ].map((item) => (
              <div key={item.step} className="relative">
                <span className="text-7xl font-extrabold text-accent/8 absolute -top-4 -left-2 select-none">{item.step}</span>
                <div className="relative pt-8">
                  <div className="w-12 h-12 rounded-2xl bg-accent-soft border border-accent/10 flex items-center justify-center mb-4">
                    <item.icon size={22} className="text-accent" />
                  </div>
                  <h3 className="text-lg font-bold text-text-primary mb-2">{item.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="py-16 md:py-24 px-4 md:px-6 bg-bg-secondary/50">
        <div className="max-w-6xl mx-auto">
          <p className="text-accent font-semibold text-sm text-center mb-3 tracking-wide uppercase">One account, many roles</p>
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary text-center mb-4 tracking-tight">
            Three Roles, One Platform
          </h2>
          <p className="text-text-secondary text-center max-w-xl mx-auto mb-12">
            The same account works differently depending on your role in each event.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: Users,
                title: "Host",
                desc: "Create events, share codes, set photo pricing, manage staff and track revenue from your dashboard.",
                color: "text-accent",
                bg: "bg-accent-soft",
                borderColor: "border-accent/15",
              },
              {
                icon: Camera,
                title: "Photographer",
                desc: "Join events with a code, bulk upload your shots, manage your gallery, and earn from downloads.",
                color: "text-blue-400",
                bg: "bg-blue-400/10",
                borderColor: "border-blue-400/15",
              },
              {
                icon: ScanFace,
                title: "Attendee",
                desc: "Scan your face once per event. AI finds every photo you appear in — across all events, all photographers.",
                color: "text-purple-400",
                bg: "bg-purple-400/10",
                borderColor: "border-purple-400/15",
              },
            ].map((role) => (
              <div key={role.title} className={`bg-bg-card border ${role.borderColor} rounded-2xl p-6 hover:shadow-lg transition-all duration-300`}>
                <div className={`w-12 h-12 rounded-2xl ${role.bg} flex items-center justify-center mb-5`}>
                  <role.icon size={24} className={role.color} />
                </div>
                <h3 className="text-lg font-bold text-text-primary mb-2">{role.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{role.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-accent font-semibold text-sm text-center mb-3 tracking-wide uppercase">Features</p>
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary text-center mb-12 tracking-tight">
            Built for scale and privacy
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: ScanFace, title: "AI Face Matching", desc: "One selfie scan per event. Every photo of you surfaces automatically — no manual search." },
              { icon: Shield, title: "Privacy First", desc: "Facial data is scoped to each event and never shared. You control your data." },
              { icon: Zap, title: "Instant Access", desc: "Photos are matched at upload time. By the time you open the app, your gallery is ready." },
              { icon: Upload, title: "Bulk Upload", desc: "Photographers can upload hundreds of photos at once. Direct-to-storage, zero server load." },
              { icon: BarChart3, title: "Host Analytics", desc: "Real-time insights: downloads, revenue, photographer performance, engagement metrics." },
              { icon: Globe, title: "Share Anywhere", desc: "Download hi-res photos or share directly to social media, email, or messaging apps." },
            ].map((f) => (
              <div key={f.title} className="bg-bg-card border border-border rounded-2xl p-5 hover:border-accent/20 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-accent-soft flex items-center justify-center mb-3">
                  <f.icon size={20} className="text-accent" />
                </div>
                <h3 className="text-base font-bold text-text-primary mb-1.5">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center bg-bg-card border border-border rounded-3xl p-8 md:p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--accent)_0%,_transparent_70%)] opacity-[0.04]" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-3 tracking-tight">
              Ready to try Taggz?
            </h2>
            <p className="text-text-secondary mb-8">
              Create your account in seconds and set up your first event today.
            </p>
            <Link href="/auth/signup" className="inline-flex items-center gap-2 bg-accent text-on-accent px-8 py-4 rounded-full font-semibold hover:bg-accent-hover hover:shadow-lg hover:shadow-accent/20 transition-all">
              Get Started Free <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8 px-4 md:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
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
