"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/Navbar";
import {
  ArrowLeft,
  Type,
  Calendar,
  Clock,
  MapPin,
  FileText,
  Image as ImageIcon,
  DollarSign,
  Copy,
  Check,
  Share2,
  QrCode,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import type { EventType, EventPricing } from "@/lib/types";
import toast from "react-hot-toast";

const eventTypes: { value: EventType; label: string }[] = [
  { value: "party", label: "Party" },
  { value: "wedding", label: "Wedding" },
  { value: "sports", label: "Sports" },
  { value: "corporate", label: "Corporate" },
  { value: "concert", label: "Concert" },
  { value: "birthday", label: "Birthday" },
  { value: "other", label: "Other" },
];

export default function CreateEventPage() {
  const router = useRouter();
  const { isAuthenticated, createEvent } = useAppStore();
  const [step, setStep] = useState<"form" | "success">("form");
  const [createdCode, setCreatedCode] = useState("");
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    location: "",
    type: "party" as EventType,
    description: "",
    coverImage: "",
    pricingModel: "free" as EventPricing["model"],
    pricePerPhoto: 2.99,
    pricePerPack: 19.99,
    packSize: 10,
    requireApproval: false,
  });

  if (!isAuthenticated) {
    router.push("/auth/login");
    return null;
  }

  const updateForm = (field: string, value: unknown) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleCreate = () => {
    if (!form.name || !form.date) {
      toast.error("Please fill in event name and date");
      return;
    }
    const event = createEvent({
      name: form.name,
      date: form.date,
      time: form.time,
      location: form.location,
      type: form.type,
      description: form.description,
      coverImage: form.coverImage || "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop",
      pricing: {
        model: form.pricingModel,
        pricePerPhoto: form.pricingModel === "free" ? 0 : form.pricePerPhoto,
        pricePerPack: form.pricingModel === "per-pack" ? form.pricePerPack : 0,
        packSize: form.pricingModel === "per-pack" ? form.packSize : 0,
        currency: "USD",
      },
      requireApproval: form.requireApproval,
    });
    setCreatedCode(event.code);
    setStep("success");
    toast.success("Event created!");
  };

  const copyCode = () => {
    navigator.clipboard.writeText(createdCode);
    setCopied(true);
    toast.success("Code copied!");
    setTimeout(() => setCopied(false), 2000);
  };

  if (step === "success") {
    return (
      <div className="min-h-screen bg-bg-primary">
        <Navbar />
        <main className="pt-16 md:pt-20 pb-20 md:pb-8">
          <div className="max-w-md mx-auto px-4 md:px-6 py-16 text-center">
            <div className="w-20 h-20 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-accent" />
            </div>
            <h1 className="text-2xl font-bold text-text-primary mb-2">Event Created!</h1>
            <p className="text-text-secondary mb-8">Share this code with your photographers and attendees.</p>

            <div className="bg-bg-card border border-border rounded-2xl p-6 mb-6">
              <p className="text-sm text-text-muted mb-2">Event Code</p>
              <div className="flex items-center justify-center gap-3">
                <span className="text-3xl font-mono font-bold text-accent tracking-widest">
                  {createdCode}
                </span>
                <button onClick={copyCode} className="p-2 bg-bg-input rounded-lg text-text-secondary hover:text-accent transition-colors">
                  {copied ? <Check size={18} /> : <Copy size={18} />}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-8">
              <button className="flex items-center justify-center gap-2 py-3 bg-bg-card border border-border rounded-xl text-sm font-medium text-text-secondary hover:border-accent/30 transition-colors">
                <QrCode size={16} /> QR Code
              </button>
              <button className="flex items-center justify-center gap-2 py-3 bg-bg-card border border-border rounded-xl text-sm font-medium text-text-secondary hover:border-accent/30 transition-colors">
                <Share2 size={16} /> Share Link
              </button>
            </div>

            <button
              onClick={() => router.push("/dashboard")}
              className="w-full bg-accent text-on-accent py-3.5 rounded-xl font-semibold hover:bg-accent-hover transition-colors"
            >
              Go to Dashboard
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <main className="pt-16 md:pt-20 pb-20 md:pb-8">
        <div className="max-w-2xl mx-auto px-4 md:px-6 py-8">
          <div className="flex items-center gap-4 mb-8">
            <button onClick={() => router.back()} className="p-2 bg-bg-card border border-border rounded-xl text-text-secondary hover:text-text-primary transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-2xl font-bold text-text-primary">Create Event</h1>
          </div>

          <div className="space-y-6">
            {/* Event Name */}
            <div className="bg-bg-card border border-border rounded-2xl p-6 space-y-5">
              <h2 className="font-bold text-text-primary">Event Details</h2>
              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Event Name</label>
                <div className="relative">
                  <Type size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input type="text" value={form.name} onChange={(e) => updateForm("name", e.target.value)} placeholder="e.g. Sarah & Mike's Wedding" className="w-full bg-bg-input border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-text-primary" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Description</label>
                <div className="relative">
                  <FileText size={18} className="absolute left-4 top-4 text-text-muted" />
                  <textarea value={form.description} onChange={(e) => updateForm("description", e.target.value)} placeholder="Tell people about your event..." rows={3} className="w-full bg-bg-input border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-text-primary resize-none" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Event Type</label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {eventTypes.map((t) => (
                    <button key={t.value} onClick={() => updateForm("type", t.value)} className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${form.type === t.value ? "bg-accent text-on-accent" : "bg-bg-input border border-border text-text-secondary hover:border-accent/30"}`}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Date</label>
                  <div className="relative">
                    <Calendar size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                    <input type="date" value={form.date} onChange={(e) => updateForm("date", e.target.value)} className="w-full bg-bg-input border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-text-primary" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-text-secondary mb-2">Time</label>
                  <div className="relative">
                    <Clock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                    <input type="time" value={form.time} onChange={(e) => updateForm("time", e.target.value)} className="w-full bg-bg-input border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-text-primary" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Location</label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input type="text" value={form.location} onChange={(e) => updateForm("location", e.target.value)} placeholder="Venue name, city" className="w-full bg-bg-input border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-text-primary" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-text-secondary mb-2">Cover Image URL</label>
                <div className="relative">
                  <ImageIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
                  <input type="url" value={form.coverImage} onChange={(e) => updateForm("coverImage", e.target.value)} placeholder="https://... (optional)" className="w-full bg-bg-input border border-border rounded-xl pl-11 pr-4 py-3.5 text-sm text-text-primary" />
                </div>
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-bg-card border border-border rounded-2xl p-6 space-y-5">
              <h2 className="font-bold text-text-primary flex items-center gap-2">
                <DollarSign size={18} className="text-accent" /> Pricing
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { value: "free", label: "Free" },
                  { value: "per-photo", label: "Per Photo" },
                  { value: "per-pack", label: "Per Pack" },
                ].map((opt) => (
                  <button key={opt.value} onClick={() => updateForm("pricingModel", opt.value)} className={`py-3 rounded-xl text-sm font-medium transition-all ${form.pricingModel === opt.value ? "bg-accent text-on-accent" : "bg-bg-input border border-border text-text-secondary"}`}>
                    {opt.label}
                  </button>
                ))}
              </div>

              {form.pricingModel === "per-photo" && (
                <div>
                  <label className="block text-sm text-text-secondary mb-2">Price per photo (USD)</label>
                  <input type="number" step="0.01" value={form.pricePerPhoto} onChange={(e) => updateForm("pricePerPhoto", parseFloat(e.target.value))} className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-sm text-text-primary" />
                </div>
              )}

              {form.pricingModel === "per-pack" && (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-text-secondary mb-2">Pack price (USD)</label>
                    <input type="number" step="0.01" value={form.pricePerPack} onChange={(e) => updateForm("pricePerPack", parseFloat(e.target.value))} className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-sm text-text-primary" />
                  </div>
                  <div>
                    <label className="block text-sm text-text-secondary mb-2">Photos per pack</label>
                    <input type="number" value={form.packSize} onChange={(e) => updateForm("packSize", parseInt(e.target.value))} className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-sm text-text-primary" />
                  </div>
                </div>
              )}
            </div>

            {/* Settings */}
            <div className="bg-bg-card border border-border rounded-2xl p-6">
              <label className="flex items-center justify-between cursor-pointer">
                <div>
                  <p className="font-medium text-text-primary text-sm">Require approval for photographers</p>
                  <p className="text-xs text-text-muted">Photographers must be approved before uploading</p>
                </div>
                <div className={`w-11 h-6 rounded-full transition-colors relative ${form.requireApproval ? "bg-accent" : "bg-bg-input"}`} onClick={() => updateForm("requireApproval", !form.requireApproval)}>
                  <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${form.requireApproval ? "translate-x-5.5" : "translate-x-0.5"}`} />
                </div>
              </label>
            </div>

            <button onClick={handleCreate} className="w-full bg-accent text-on-accent py-4 rounded-xl font-semibold hover:bg-accent-hover transition-colors text-base">
              Create Event
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
