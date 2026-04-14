"use client";

import { use, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Share2,
  Copy,
  Check,
  Crown,
  Camera,
  Users,
  Image as ImageIcon,
  Download,
  DollarSign,
  Star,
  Trash2,
  Upload,
  ScanFace,
  Eye,
  QrCode,
  UserMinus,
  UserCheck,
  BarChart3,
  TrendingUp,
  Award,
  Activity,
  Layers,
} from "lucide-react";
import { useAppStore } from "@/lib/store";
import Navbar from "@/components/Navbar";
import toast from "react-hot-toast";

export default function EventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const {
    getEventById,
    getMyRoleInEvent,
    getEventPhotos,
    getMyPhotosInEvent,
    getMyMatchedPhotos,
    getEventStats,
    getMyEarnings,
    isEnrolled,
    enrollFace,
    uploadPhoto,
    bulkUploadPhotos,
    toggleFeatured,
    deletePhoto,
    getEventMembers,
    removeMember,
    approveMember,
    getMemberName,
  } = useAppStore();

  const event = getEventById(id);
  const myRole = getMyRoleInEvent(id);
  const allPhotos = getEventPhotos(id);
  const myUploadedPhotos = getMyPhotosInEvent(id);
  const matchedPhotos = getMyMatchedPhotos(id);
  const stats = getEventStats(id);
  const earnings = getMyEarnings(id);
  const enrolled = isEnrolled(id);

  const [activeTab, setActiveTab] = useState<"all" | "mine" | "matched" | "manage" | "staff" | "insights">("all");
  const [codeCopied, setCodeCopied] = useState(false);
  const [uploadUrl, setUploadUrl] = useState("");
  const [bulkUrls, setBulkUrls] = useState("");
  const [showUpload, setShowUpload] = useState(false);
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [enrolling, setEnrolling] = useState(false);
  const members = getEventMembers(id);

  if (!event) {
    return (
      <div className="min-h-screen bg-bg-primary flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-text-primary mb-2">Event Not Found</h1>
          <Link href="/dashboard" className="text-accent font-semibold hover:underline">Back to Dashboard</Link>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(event.date).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const copyCode = () => {
    navigator.clipboard.writeText(event.code);
    setCodeCopied(true);
    toast.success("Code copied!");
    setTimeout(() => setCodeCopied(false), 2000);
  };

  const handleUpload = () => {
    if (!uploadUrl.trim()) {
      toast.error("Please enter a photo URL");
      return;
    }
    uploadPhoto(id, uploadUrl.trim());
    setUploadUrl("");
    setShowUpload(false);
    toast.success("Photo uploaded!");
  };

  const handleBulkUpload = () => {
    const urls = bulkUrls
      .split("\n")
      .map((u) => u.trim())
      .filter((u) => u.length > 0);
    if (urls.length === 0) {
      toast.error("Please enter at least one URL");
      return;
    }
    bulkUploadPhotos(id, urls);
    setBulkUrls("");
    setShowBulkUpload(false);
    toast.success(`${urls.length} photos uploaded!`);
  };

  const handleEnroll = async () => {
    setEnrolling(true);
    await new Promise((r) => setTimeout(r, 1500));
    enrollFace(id);
    setEnrolling(false);
    toast.success("Face enrolled! AI is now matching your photos.");
  };

  const roleConfig = {
    host: { label: "Host", icon: Crown, color: "text-accent", bg: "bg-accent/10" },
    photographer: { label: "Photographer", icon: Camera, color: "text-blue-400", bg: "bg-blue-400/10" },
    attendee: { label: "Attendee", icon: Users, color: "text-purple-400", bg: "bg-purple-400/10" },
  };

  const rc = myRole ? roleConfig[myRole] : null;

  // Determine tabs based on role
  const tabs: { id: string; label: string; count?: number }[] = [];
  if (myRole === "host") {
    tabs.push({ id: "all", label: "All Photos", count: allPhotos.length });
    tabs.push({ id: "staff", label: "Staff", count: members.filter((m) => m.role !== "host").length });
    tabs.push({ id: "insights", label: "Insights" });
    tabs.push({ id: "manage", label: "Settings" });
  }
  if (myRole === "photographer") {
    tabs.push({ id: "mine", label: "My Uploads", count: myUploadedPhotos.length });
    tabs.push({ id: "all", label: "All Photos", count: allPhotos.length });
  }
  if (myRole === "attendee") {
    tabs.push({ id: "matched", label: "My Photos", count: matchedPhotos.length });
    tabs.push({ id: "all", label: "All Photos", count: allPhotos.length });
  }

  const displayPhotos =
    activeTab === "mine" ? myUploadedPhotos :
    activeTab === "matched" ? matchedPhotos :
    allPhotos;

  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />

      <main className="pt-16 md:pt-20 pb-20 md:pb-8">
        {/* Hero */}
        <div className="relative h-48 md:h-64 overflow-hidden">
          <img src={event.coverImage} alt={event.name} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-bg-primary/40 to-transparent" />
          <div className="absolute top-4 left-4 flex gap-2">
            <button onClick={() => router.back()} className="p-2.5 bg-bg-primary/70 backdrop-blur-sm rounded-xl text-text-primary hover:bg-bg-primary/90 transition-colors">
              <ArrowLeft size={20} />
            </button>
          </div>
          {rc && (
            <div className="absolute top-4 right-4">
              <span className={`flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full ${rc.bg} ${rc.color}`}>
                <rc.icon size={12} /> {rc.label}
              </span>
            </div>
          )}
        </div>

        <div className="max-w-6xl mx-auto px-4 md:px-6 -mt-6 relative z-10">
          {/* Event Info */}
          <div className="bg-bg-card border border-border rounded-2xl p-5 md:p-6 mb-6">
            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-medium text-text-muted bg-bg-input px-2.5 py-0.5 rounded-full capitalize">{event.type}</span>
                  {event.pricing.model !== "free" && (
                    <span className="text-xs font-medium text-accent bg-accent/10 px-2.5 py-0.5 rounded-full">
                      {event.pricing.model === "per-photo" ? `$${event.pricing.pricePerPhoto}/photo` : `$${event.pricing.pricePerPack}/pack`}
                    </span>
                  )}
                </div>
                <h1 className="text-xl md:text-2xl font-bold text-text-primary mb-3">{event.name}</h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-text-secondary">
                  <span className="flex items-center gap-1.5"><Calendar size={14} className="text-accent" />{formattedDate}</span>
                  <span className="flex items-center gap-1.5"><Clock size={14} className="text-accent" />{event.time}</span>
                  <span className="flex items-center gap-1.5"><MapPin size={14} className="text-accent" />{event.location}</span>
                </div>
              </div>

              {/* Event Code */}
              {(myRole === "host") && (
                <div className="bg-bg-input rounded-xl p-4 text-center shrink-0">
                  <p className="text-xs text-text-muted mb-1">Event Code</p>
                  <div className="flex items-center gap-2">
                    <span className="text-lg font-mono font-bold text-accent tracking-wider">{event.code}</span>
                    <button onClick={copyCode} className="p-1.5 text-text-muted hover:text-accent transition-colors">
                      {codeCopied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3 mt-5 pt-5 border-t border-border">
              <div className="text-center">
                <p className="text-lg font-bold text-accent">{stats.photos}</p>
                <p className="text-xs text-text-muted">Photos</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-text-primary">{stats.attendees}</p>
                <p className="text-xs text-text-muted">Attendees</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-bold text-text-primary">{stats.photographers}</p>
                <p className="text-xs text-text-muted">Photographers</p>
              </div>
              <div className="text-center hidden md:block">
                <p className="text-lg font-bold text-text-primary">{stats.downloads}</p>
                <p className="text-xs text-text-muted">Downloads</p>
              </div>
              {myRole === "host" && (
                <div className="text-center hidden md:block">
                  <p className="text-lg font-bold text-success">${stats.revenue.toFixed(2)}</p>
                  <p className="text-xs text-text-muted">Revenue</p>
                </div>
              )}
            </div>
          </div>

          {/* Photographer Earnings Banner */}
          {myRole === "photographer" && (
            <div className="bg-blue-400/10 border border-blue-400/20 rounded-2xl p-5 mb-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-400/20 flex items-center justify-center">
                  <DollarSign size={24} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-sm text-text-secondary">Your Earnings</p>
                  <p className="text-2xl font-bold text-blue-400">${earnings.revenue.toFixed(2)}</p>
                </div>
              </div>
              <div className="flex gap-6 text-sm text-text-secondary">
                <span>{earnings.photos} photos</span>
                <span>{earnings.downloads} downloads</span>
              </div>
            </div>
          )}

          {/* Face Enrollment Banner for Attendees */}
          {myRole === "attendee" && !enrolled && (
            <div className="bg-purple-400/10 border border-purple-400/20 rounded-2xl p-6 mb-6 text-center">
              <ScanFace size={48} className="text-purple-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-text-primary mb-2">Scan Your Face</h3>
              <p className="text-sm text-text-secondary mb-4 max-w-md mx-auto">
                Take a quick selfie so our AI can find every photo of you from this event. Your facial data is only used within this event.
              </p>
              <button
                onClick={handleEnroll}
                disabled={enrolling}
                className="bg-purple-400 text-white px-6 py-3 rounded-xl font-semibold hover:bg-purple-500 transition-colors flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
              >
                {enrolling ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <><ScanFace size={18} /> Start Face Scan</>
                )}
              </button>
            </div>
          )}

          {myRole === "attendee" && enrolled && matchedPhotos.length > 0 && activeTab !== "matched" && (
            <div className="bg-purple-400/10 border border-purple-400/20 rounded-xl p-4 mb-6 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ScanFace size={20} className="text-purple-400" />
                <span className="text-sm text-text-primary font-medium">
                  AI found <strong className="text-purple-400">{matchedPhotos.length} photos</strong> of you!
                </span>
              </div>
              <button onClick={() => setActiveTab("matched")} className="text-purple-400 text-sm font-semibold hover:underline">
                View
              </button>
            </div>
          )}

          {/* Tabs */}
          {tabs.length > 0 && (
            <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? "bg-accent text-on-accent"
                      : "bg-bg-card border border-border text-text-secondary hover:text-text-primary"
                  }`}
                >
                  {tab.label}
                  {tab.count !== undefined && (
                    <span className={`text-xs ${activeTab === tab.id ? "text-on-accent/70" : "text-text-muted"}`}>
                      ({tab.count})
                    </span>
                  )}
                </button>
              ))}

              {/* Upload button for photographers and hosts */}
              {(myRole === "photographer" || myRole === "host") && (
                <button
                  onClick={() => setShowUpload(!showUpload)}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-medium bg-blue-400/10 text-blue-400 border border-blue-400/20 hover:bg-blue-400/20 transition-all ml-auto whitespace-nowrap"
                >
                  <Upload size={16} /> Upload Photos
                </button>
              )}
            </div>
          )}

          {/* Upload Form */}
          {showUpload && (
            <div className="bg-bg-card border border-border rounded-2xl p-5 mb-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-text-primary">Upload Photo</h3>
                {myRole === "host" && (
                  <button
                    onClick={() => { setShowUpload(false); setShowBulkUpload(true); }}
                    className="text-xs text-blue-400 font-semibold hover:underline flex items-center gap-1"
                  >
                    <Layers size={12} /> Switch to Bulk Upload
                  </button>
                )}
              </div>
              <div className="flex gap-3">
                <input
                  type="url"
                  value={uploadUrl}
                  onChange={(e) => setUploadUrl(e.target.value)}
                  placeholder="Enter image URL"
                  className="flex-1 bg-bg-input border border-border rounded-xl px-4 py-3 text-sm text-text-primary"
                />
                <button onClick={handleUpload} className="bg-blue-400 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-500 transition-colors text-sm">
                  Upload
                </button>
              </div>
              <div className="border-2 border-dashed border-border rounded-xl p-8 text-center cursor-pointer hover:border-blue-400/30 transition-colors">
                <Upload size={32} className="mx-auto text-text-muted mb-2" />
                <p className="text-sm text-text-muted">Drag & drop photos or click to browse</p>
              </div>
            </div>
          )}

          {/* Bulk Upload Form (Host) */}
          {showBulkUpload && (
            <div className="bg-bg-card border border-blue-400/20 rounded-2xl p-5 mb-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-text-primary flex items-center gap-2">
                  <Layers size={18} className="text-blue-400" /> Bulk Upload
                </h3>
                <button
                  onClick={() => { setShowBulkUpload(false); setShowUpload(true); }}
                  className="text-xs text-text-muted hover:text-text-secondary"
                >
                  Single upload
                </button>
              </div>
              <p className="text-sm text-text-secondary">Paste one image URL per line to upload multiple photos at once.</p>
              <textarea
                value={bulkUrls}
                onChange={(e) => setBulkUrls(e.target.value)}
                placeholder={"https://example.com/photo1.jpg\nhttps://example.com/photo2.jpg\nhttps://example.com/photo3.jpg"}
                rows={6}
                className="w-full bg-bg-input border border-border rounded-xl px-4 py-3 text-sm text-text-primary font-mono resize-none"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-text-muted">
                  {bulkUrls.split("\n").filter((u) => u.trim()).length} URLs detected
                </span>
                <button onClick={handleBulkUpload} className="bg-blue-400 text-white px-5 py-3 rounded-xl font-semibold hover:bg-blue-500 transition-colors text-sm flex items-center gap-2">
                  <Upload size={16} /> Upload All
                </button>
              </div>
            </div>
          )}

          {/* Staff Tab (Host) */}
          {activeTab === "staff" && myRole === "host" && (
            <div className="space-y-6 mb-6">
              {/* Pending Approvals */}
              {members.filter((m) => !m.approved).length > 0 && (
                <div className="bg-warning/10 border border-warning/20 rounded-2xl p-5">
                  <h3 className="font-bold text-text-primary mb-3 flex items-center gap-2">
                    <UserCheck size={18} className="text-warning" /> Pending Approvals
                  </h3>
                  <div className="space-y-2">
                    {members.filter((m) => !m.approved).map((m) => (
                      <div key={m.userId} className="flex items-center gap-3 bg-bg-primary/50 rounded-xl p-3">
                        <div className="w-9 h-9 rounded-full bg-warning/20 flex items-center justify-center text-warning font-semibold text-sm">
                          {m.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-text-primary">{m.name}</p>
                          <p className="text-xs text-text-muted capitalize">{m.role}</p>
                        </div>
                        <button
                          onClick={() => { approveMember(id, m.userId); toast.success(`${m.name} approved`); }}
                          className="p-2 bg-success/20 rounded-lg text-success hover:bg-success/30 transition-colors"
                        >
                          <UserCheck size={16} />
                        </button>
                        <button
                          onClick={() => { removeMember(id, m.userId); toast.success(`${m.name} removed`); }}
                          className="p-2 bg-danger/20 rounded-lg text-danger hover:bg-danger/30 transition-colors"
                        >
                          <UserMinus size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Photographers */}
              <div className="bg-bg-card border border-border rounded-2xl p-5">
                <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                  <Camera size={18} className="text-blue-400" /> Photographers ({members.filter((m) => m.role === "photographer" && m.approved).length})
                </h3>
                {members.filter((m) => m.role === "photographer" && m.approved).length === 0 ? (
                  <p className="text-sm text-text-muted py-4 text-center">No photographers yet. Share the event code to invite them.</p>
                ) : (
                  <div className="space-y-2">
                    {members.filter((m) => m.role === "photographer" && m.approved).map((m) => {
                      const photosBy = allPhotos.filter((p) => p.photographerId === m.userId);
                      const downloads = photosBy.reduce((sum, p) => sum + p.downloads, 0);
                      return (
                        <div key={m.userId} className="flex items-center gap-3 p-3 rounded-xl hover:bg-bg-input transition-colors">
                          <div className="w-9 h-9 rounded-full bg-blue-400/20 flex items-center justify-center text-blue-400 font-semibold text-sm">
                            {m.name.charAt(0)}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-text-primary">{m.name}</p>
                            <p className="text-xs text-text-muted">
                              {photosBy.length} photos &middot; {downloads} downloads
                            </p>
                          </div>
                          <button
                            onClick={() => { removeMember(id, m.userId); toast.success(`${m.name} removed`); }}
                            className="p-1.5 text-text-muted hover:text-danger transition-colors"
                          >
                            <UserMinus size={15} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Attendees */}
              <div className="bg-bg-card border border-border rounded-2xl p-5">
                <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                  <Users size={18} className="text-purple-400" /> Attendees ({members.filter((m) => m.role === "attendee").length})
                </h3>
                {members.filter((m) => m.role === "attendee").length === 0 ? (
                  <p className="text-sm text-text-muted py-4 text-center">No attendees yet.</p>
                ) : (
                  <div className="space-y-2">
                    {members.filter((m) => m.role === "attendee").map((m) => (
                      <div key={m.userId} className="flex items-center gap-3 p-3 rounded-xl hover:bg-bg-input transition-colors">
                        <div className="w-9 h-9 rounded-full bg-purple-400/20 flex items-center justify-center text-purple-400 font-semibold text-sm">
                          {m.name.charAt(0)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-text-primary">{m.name}</p>
                          <p className="text-xs text-text-muted">
                            Joined {new Date(m.joinedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                          </p>
                        </div>
                        <button
                          onClick={() => { removeMember(id, m.userId); toast.success(`${m.name} removed`); }}
                          className="p-1.5 text-text-muted hover:text-danger transition-colors"
                        >
                          <UserMinus size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Insights Tab (Host) */}
          {activeTab === "insights" && myRole === "host" && (() => {
            const photographers = members.filter((m) => m.role === "photographer" && m.approved);
            const photosByPhotographer = photographers.map((m) => {
              const photos = allPhotos.filter((p) => p.photographerId === m.userId);
              return {
                name: m.name,
                photos: photos.length,
                downloads: photos.reduce((s, p) => s + p.downloads, 0),
                revenue: photos.reduce((s, p) => s + p.revenue, 0),
              };
            }).sort((a, b) => b.downloads - a.downloads);

            const topPhotos = [...allPhotos].sort((a, b) => b.downloads - a.downloads).slice(0, 5);
            const totalDownloads = allPhotos.reduce((s, p) => s + p.downloads, 0);
            const avgDownloads = allPhotos.length > 0 ? totalDownloads / allPhotos.length : 0;
            const featuredCount = allPhotos.filter((p) => p.featured).length;

            return (
              <div className="space-y-6 mb-6">
                {/* KPI Cards */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {[
                    { label: "Total Photos", value: stats.photos.toString(), icon: ImageIcon, color: "text-accent", bg: "bg-accent/10" },
                    { label: "Total Downloads", value: totalDownloads.toLocaleString(), icon: Download, color: "text-blue-400", bg: "bg-blue-400/10" },
                    { label: "Revenue", value: `$${stats.revenue.toFixed(2)}`, icon: DollarSign, color: "text-success", bg: "bg-success/10" },
                    { label: "Avg Downloads", value: avgDownloads.toFixed(1), icon: TrendingUp, color: "text-purple-400", bg: "bg-purple-400/10" },
                  ].map((kpi) => (
                    <div key={kpi.label} className="bg-bg-card border border-border rounded-xl p-4">
                      <div className={`w-9 h-9 rounded-lg ${kpi.bg} flex items-center justify-center mb-2`}>
                        <kpi.icon size={18} className={kpi.color} />
                      </div>
                      <p className="text-xl font-bold text-text-primary">{kpi.value}</p>
                      <p className="text-xs text-text-muted">{kpi.label}</p>
                    </div>
                  ))}
                </div>

                {/* Engagement Bar */}
                <div className="bg-bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                    <Activity size={18} className="text-accent" /> Engagement Overview
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="text-text-secondary">Gallery Capacity</span>
                        <span className="text-text-primary font-medium">{stats.photos} photos</span>
                      </div>
                      <div className="w-full h-3 bg-bg-input rounded-full overflow-hidden">
                        <div className="h-full bg-accent rounded-full" style={{ width: `${Math.min(stats.photos * 2, 100)}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="text-text-secondary">Featured Photos</span>
                        <span className="text-text-primary font-medium">{featuredCount} / {stats.photos}</span>
                      </div>
                      <div className="w-full h-3 bg-bg-input rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${stats.photos > 0 ? (featuredCount / stats.photos) * 100 : 0}%` }} />
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-between text-sm mb-1.5">
                        <span className="text-text-secondary">Download Rate</span>
                        <span className="text-text-primary font-medium">{stats.photos > 0 ? ((totalDownloads / stats.photos) * 100 / Math.max(totalDownloads, 1) * 100).toFixed(0) : 0}%</span>
                      </div>
                      <div className="w-full h-3 bg-bg-input rounded-full overflow-hidden">
                        <div className="h-full bg-blue-400 rounded-full" style={{ width: `${Math.min(avgDownloads * 2, 100)}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Top Photos */}
                <div className="bg-bg-card border border-border rounded-2xl p-5">
                  <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                    <Award size={18} className="text-accent" /> Top Photos by Downloads
                  </h3>
                  {topPhotos.length === 0 ? (
                    <p className="text-sm text-text-muted text-center py-4">No photos yet</p>
                  ) : (
                    <div className="space-y-3">
                      {topPhotos.map((photo, idx) => (
                        <div key={photo.id} className="flex items-center gap-3">
                          <span className={`text-sm font-bold w-6 text-center ${idx === 0 ? "text-accent" : "text-text-muted"}`}>
                            #{idx + 1}
                          </span>
                          <div className="w-12 h-12 rounded-lg overflow-hidden shrink-0">
                            <img src={photo.thumbnailUrl} alt="" className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-text-primary truncate">by {photo.photographerName}</p>
                            <p className="text-xs text-text-muted">{new Date(photo.uploadedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</p>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-sm font-bold text-text-primary">{photo.downloads}</p>
                            <p className="text-[10px] text-text-muted">downloads</p>
                          </div>
                          {photo.revenue > 0 && (
                            <div className="text-right shrink-0">
                              <p className="text-sm font-bold text-success">${photo.revenue.toFixed(2)}</p>
                              <p className="text-[10px] text-text-muted">revenue</p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Revenue by Photographer */}
                {photosByPhotographer.length > 0 && (
                  <div className="bg-bg-card border border-border rounded-2xl p-5">
                    <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2">
                      <BarChart3 size={18} className="text-blue-400" /> Performance by Photographer
                    </h3>
                    <div className="space-y-3">
                      {photosByPhotographer.map((p) => {
                        const maxDl = Math.max(...photosByPhotographer.map((x) => x.downloads), 1);
                        return (
                          <div key={p.name}>
                            <div className="flex items-center justify-between text-sm mb-1">
                              <span className="text-text-primary font-medium">{p.name}</span>
                              <span className="text-text-muted text-xs">{p.photos} photos &middot; {p.downloads} dl{p.revenue > 0 ? ` · $${p.revenue.toFixed(2)}` : ""}</span>
                            </div>
                            <div className="w-full h-2.5 bg-bg-input rounded-full overflow-hidden">
                              <div className="h-full bg-blue-400 rounded-full transition-all" style={{ width: `${(p.downloads / maxDl) * 100}%` }} />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })()}

          {/* Settings Tab (Host) — formerly "Manage" */}
          {activeTab === "manage" && myRole === "host" && (
            <div className="space-y-6 mb-6">
              <div className="bg-bg-card border border-border rounded-2xl p-5">
                <h3 className="font-bold text-text-primary mb-4">Event Settings</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-sm text-text-secondary">Event Code</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-accent font-bold">{event.code}</span>
                      <button onClick={copyCode} className="p-1 text-text-muted hover:text-accent"><Copy size={14} /></button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-sm text-text-secondary">Pricing</span>
                    <span className="text-sm text-text-primary capitalize">{event.pricing.model === "free" ? "Free" : event.pricing.model}</span>
                  </div>
                  <div className="flex items-center justify-between py-2 border-b border-border">
                    <span className="text-sm text-text-secondary">Total Revenue</span>
                    <span className="text-sm font-bold text-success">${stats.revenue.toFixed(2)}</span>
                  </div>
                  <div className="flex items-center justify-between py-2">
                    <span className="text-sm text-text-secondary">Photographer Approval</span>
                    <span className="text-sm text-text-primary">{event.requireApproval ? "Required" : "Auto-approve"}</span>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button className="flex items-center justify-center gap-2 py-3 bg-bg-card border border-border rounded-xl text-sm font-medium text-text-secondary hover:border-accent/30 transition-colors">
                  <QrCode size={16} /> Share QR Code
                </button>
                <button className="flex items-center justify-center gap-2 py-3 bg-bg-card border border-border rounded-xl text-sm font-medium text-text-secondary hover:border-accent/30 transition-colors">
                  <Share2 size={16} /> Share Link
                </button>
                <button
                  onClick={() => { setShowBulkUpload(true); setShowUpload(false); }}
                  className="flex items-center justify-center gap-2 py-3 bg-blue-400/10 border border-blue-400/20 rounded-xl text-sm font-medium text-blue-400 hover:bg-blue-400/20 transition-colors"
                >
                  <Layers size={16} /> Bulk Upload
                </button>
                <button
                  onClick={() => setActiveTab("staff")}
                  className="flex items-center justify-center gap-2 py-3 bg-bg-card border border-border rounded-xl text-sm font-medium text-text-secondary hover:border-accent/30 transition-colors"
                >
                  <Users size={16} /> Manage Staff
                </button>
              </div>
            </div>
          )}

          {/* Photo Grid */}
          {activeTab !== "manage" && activeTab !== "staff" && activeTab !== "insights" && (
            <>
              {displayPhotos.length === 0 ? (
                <div className="text-center py-20">
                  <ImageIcon size={64} className="mx-auto text-text-muted mb-4" />
                  <h3 className="text-lg font-bold text-text-primary mb-2">
                    {activeTab === "matched" ? "No matched photos yet" : "No photos yet"}
                  </h3>
                  <p className="text-text-secondary text-sm">
                    {activeTab === "matched"
                      ? enrolled
                        ? "New photos will be matched automatically when uploaded."
                        : "Complete face enrollment to find your photos."
                      : "Photos will appear here once photographers start uploading."}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {displayPhotos.map((photo) => (
                    <div key={photo.id} className="group relative aspect-square rounded-xl overflow-hidden bg-bg-card border border-border">
                      <img
                        src={photo.thumbnailUrl}
                        alt="Event photo"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                      {/* Photo overlay actions */}
                      <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button className="p-1.5 bg-bg-primary/70 backdrop-blur-sm rounded-lg text-text-primary hover:text-accent transition-colors">
                              <Download size={14} />
                            </button>
                            <button className="p-1.5 bg-bg-primary/70 backdrop-blur-sm rounded-lg text-text-primary hover:text-accent transition-colors">
                              <Share2 size={14} />
                            </button>
                            {myRole === "host" && (
                              <button
                                onClick={() => toggleFeatured(photo.id)}
                                className={`p-1.5 bg-bg-primary/70 backdrop-blur-sm rounded-lg transition-colors ${photo.featured ? "text-accent" : "text-text-primary hover:text-accent"}`}
                              >
                                <Star size={14} fill={photo.featured ? "currentColor" : "none"} />
                              </button>
                            )}
                          </div>
                          {(myRole === "host" || (myRole === "photographer" && photo.photographerId === "user-1")) && (
                            <button
                              onClick={() => { deletePhoto(photo.id); toast.success("Photo deleted"); }}
                              className="p-1.5 bg-bg-primary/70 backdrop-blur-sm rounded-lg text-text-primary hover:text-danger transition-colors"
                            >
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Feature badge */}
                      {photo.featured && (
                        <div className="absolute top-2 left-2">
                          <Star size={14} className="text-accent" fill="currentColor" />
                        </div>
                      )}

                      {/* Download count */}
                      {photo.downloads > 0 && (
                        <div className="absolute top-2 right-2 bg-bg-primary/70 backdrop-blur-sm text-text-primary text-[10px] font-medium px-1.5 py-0.5 rounded-md flex items-center gap-0.5">
                          <Download size={10} /> {photo.downloads}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}
