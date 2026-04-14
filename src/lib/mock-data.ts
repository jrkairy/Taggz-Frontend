import type { Event, EventMember, Photo, User, FaceEnrollment, Notification } from "./types";

export const mockUser: User = {
  id: "user-1",
  name: "Alex Rivera",
  email: "alex@taggz.io",
  avatar: "",
  bio: "Event enthusiast & community builder.",
  payoutMethod: "paypal",
  payoutEmail: "alex@paypal.me",
};

export const mockEvents: Event[] = [
  {
    id: "evt-1",
    name: "Sarah & Mike's Wedding",
    date: "2026-06-15",
    time: "14:00",
    location: "Sunset Gardens, Downtown",
    type: "wedding",
    code: "SARAH-MIKE-2026",
    hostId: "user-1",
    coverImage: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=400&fit=crop",
    description: "Join us to celebrate Sarah and Mike's special day! Professional photographers will be capturing every moment.",
    pricing: { model: "per-photo", pricePerPhoto: 2.99, pricePerPack: 19.99, packSize: 10, currency: "USD" },
    requireApproval: false,
    createdAt: "2026-04-01T10:00:00Z",
  },
  {
    id: "evt-2",
    name: "TechCon 2026 After Party",
    date: "2026-05-20",
    time: "20:00",
    location: "The Rooftop Lounge, Tech District",
    type: "party",
    code: "TECHCON-PARTY",
    hostId: "user-2",
    coverImage: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=400&fit=crop",
    description: "After party for TechCon attendees. Live DJ, open bar, and great vibes!",
    pricing: { model: "free", pricePerPhoto: 0, pricePerPack: 0, packSize: 0, currency: "USD" },
    requireApproval: false,
    createdAt: "2026-04-05T15:00:00Z",
  },
  {
    id: "evt-3",
    name: "City Marathon 2026",
    date: "2026-07-01",
    time: "07:00",
    location: "Central Park, Start Line",
    type: "sports",
    code: "MARATHON-2026",
    hostId: "user-3",
    coverImage: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&h=400&fit=crop",
    description: "Annual city marathon with over 5,000 runners. Find your race photos instantly with face recognition!",
    pricing: { model: "per-pack", pricePerPhoto: 4.99, pricePerPack: 29.99, packSize: 15, currency: "USD" },
    requireApproval: true,
    createdAt: "2026-03-15T09:00:00Z",
  },
  {
    id: "evt-4",
    name: "Annual Company Retreat",
    date: "2026-05-10",
    time: "09:00",
    location: "Mountain View Resort",
    type: "corporate",
    code: "CORP-RETREAT-26",
    hostId: "user-1",
    coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=400&fit=crop",
    description: "Team building, workshops, and networking. All photos shared freely within the team.",
    pricing: { model: "free", pricePerPhoto: 0, pricePerPack: 0, packSize: 0, currency: "USD" },
    requireApproval: false,
    createdAt: "2026-04-08T11:00:00Z",
  },
  {
    id: "evt-5",
    name: "Jake's 30th Birthday Bash",
    date: "2026-08-12",
    time: "19:00",
    location: "The Grand Ballroom",
    type: "birthday",
    code: "JAKE-30",
    hostId: "user-4",
    coverImage: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=400&fit=crop",
    description: "It's the big 3-0! Come celebrate with Jake. Dress code: black tie optional.",
    pricing: { model: "free", pricePerPhoto: 0, pricePerPack: 0, packSize: 0, currency: "USD" },
    requireApproval: false,
    createdAt: "2026-04-10T16:00:00Z",
  },
];

export const mockMemberNames: Record<string, string> = {
  "user-1": "Alex Rivera",
  "user-2": "Jordan Lee",
  "user-3": "Sam Patel",
  "user-4": "Jake Thompson",
  "user-5": "Maria Chen",
  "user-6": "David Kim",
  "user-7": "Tom Wilson",
  "user-8": "Lisa Park",
  "user-9": "Nina Gonzalez",
  "user-10": "Chris Okafor",
  "user-11": "Priya Sharma",
};

export const mockMembers: EventMember[] = [
  // User-1 is host of evt-1 and evt-4
  { userId: "user-1", eventId: "evt-1", role: "host", joinedAt: "2026-04-01T10:00:00Z", approved: true },
  { userId: "user-1", eventId: "evt-4", role: "host", joinedAt: "2026-04-08T11:00:00Z", approved: true },
  // User-1 is photographer at evt-2
  { userId: "user-1", eventId: "evt-2", role: "photographer", joinedAt: "2026-04-06T12:00:00Z", approved: true },
  // User-1 is attendee at evt-3 and evt-5
  { userId: "user-1", eventId: "evt-3", role: "attendee", joinedAt: "2026-04-16T08:00:00Z", approved: true },
  { userId: "user-1", eventId: "evt-5", role: "attendee", joinedAt: "2026-04-11T17:00:00Z", approved: true },

  // Wedding (evt-1) staff & attendees
  { userId: "user-5", eventId: "evt-1", role: "photographer", joinedAt: "2026-04-02T09:00:00Z", approved: true },
  { userId: "user-9", eventId: "evt-1", role: "photographer", joinedAt: "2026-05-20T11:00:00Z", approved: true },
  { userId: "user-6", eventId: "evt-1", role: "attendee", joinedAt: "2026-04-05T14:00:00Z", approved: true },
  { userId: "user-10", eventId: "evt-1", role: "attendee", joinedAt: "2026-04-06T10:00:00Z", approved: true },
  { userId: "user-11", eventId: "evt-1", role: "attendee", joinedAt: "2026-04-07T16:00:00Z", approved: true },
  { userId: "user-2", eventId: "evt-1", role: "attendee", joinedAt: "2026-04-08T09:00:00Z", approved: true },

  // Corporate Retreat (evt-4) staff & attendees
  { userId: "user-8", eventId: "evt-4", role: "photographer", joinedAt: "2026-04-09T10:00:00Z", approved: true },
  { userId: "user-3", eventId: "evt-4", role: "attendee", joinedAt: "2026-04-10T08:00:00Z", approved: true },
  { userId: "user-6", eventId: "evt-4", role: "attendee", joinedAt: "2026-04-10T09:00:00Z", approved: true },
  { userId: "user-11", eventId: "evt-4", role: "attendee", joinedAt: "2026-04-10T11:00:00Z", approved: true },
  { userId: "user-10", eventId: "evt-4", role: "photographer", joinedAt: "2026-04-11T08:00:00Z", approved: false },
];

export const mockPhotos: Photo[] = [
  // Wedding photos (evt-1) - user-1 is host, can also upload
  { id: "p-1", eventId: "evt-1", photographerId: "user-5", photographerName: "Maria Chen", url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=300&h=300&fit=crop", uploadedAt: "2026-06-15T15:00:00Z", downloads: 23, revenue: 68.77, featured: true, matchedFaces: ["user-1", "user-6"] },
  { id: "p-2", eventId: "evt-1", photographerId: "user-5", photographerName: "Maria Chen", url: "https://images.unsplash.com/photo-1519741497674-611481863552?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?w=300&h=300&fit=crop", uploadedAt: "2026-06-15T15:10:00Z", downloads: 45, revenue: 134.55, featured: true, matchedFaces: ["user-1"] },
  { id: "p-3", eventId: "evt-1", photographerId: "user-5", photographerName: "Maria Chen", url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=300&h=300&fit=crop", uploadedAt: "2026-06-15T15:20:00Z", downloads: 12, revenue: 35.88, featured: false, matchedFaces: [] },
  { id: "p-4", eventId: "evt-1", photographerId: "user-1", photographerName: "Alex Rivera", url: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1520854221256-17451cc331bf?w=300&h=300&fit=crop", uploadedAt: "2026-06-15T16:00:00Z", downloads: 8, revenue: 23.92, featured: false, matchedFaces: ["user-6"] },

  // TechCon party photos (evt-2) - user-1 is photographer
  { id: "p-5", eventId: "evt-2", photographerId: "user-1", photographerName: "Alex Rivera", url: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=300&h=300&fit=crop", uploadedAt: "2026-05-20T21:00:00Z", downloads: 67, revenue: 0, featured: false, matchedFaces: [] },
  { id: "p-6", eventId: "evt-2", photographerId: "user-1", photographerName: "Alex Rivera", url: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=300&h=300&fit=crop", uploadedAt: "2026-05-20T21:30:00Z", downloads: 89, revenue: 0, featured: true, matchedFaces: ["user-1"] },
  { id: "p-7", eventId: "evt-2", photographerId: "user-1", photographerName: "Alex Rivera", url: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=300&h=300&fit=crop", uploadedAt: "2026-05-20T22:00:00Z", downloads: 34, revenue: 0, featured: false, matchedFaces: [] },
  { id: "p-8", eventId: "evt-2", photographerId: "user-1", photographerName: "Alex Rivera", url: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=300&h=300&fit=crop", uploadedAt: "2026-05-20T22:30:00Z", downloads: 12, revenue: 0, featured: false, matchedFaces: [] },

  // Marathon photos (evt-3) - user-1 is attendee
  { id: "p-9", eventId: "evt-3", photographerId: "user-7", photographerName: "Tom Wilson", url: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?w=300&h=300&fit=crop", uploadedAt: "2026-07-01T08:00:00Z", downloads: 156, revenue: 466.44, featured: true, matchedFaces: ["user-1"] },
  { id: "p-10", eventId: "evt-3", photographerId: "user-7", photographerName: "Tom Wilson", url: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1483721310020-03333e577078?w=300&h=300&fit=crop", uploadedAt: "2026-07-01T08:30:00Z", downloads: 98, revenue: 293.02, featured: false, matchedFaces: ["user-1"] },
  { id: "p-11", eventId: "evt-3", photographerId: "user-7", photographerName: "Tom Wilson", url: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop", uploadedAt: "2026-07-01T09:00:00Z", downloads: 45, revenue: 134.55, featured: false, matchedFaces: [] },

  // Corporate retreat photos (evt-4) - user-1 is host
  { id: "p-12", eventId: "evt-4", photographerId: "user-8", photographerName: "Lisa Park", url: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=300&h=300&fit=crop", uploadedAt: "2026-05-10T10:00:00Z", downloads: 34, revenue: 0, featured: true, matchedFaces: ["user-1"] },
  { id: "p-13", eventId: "evt-4", photographerId: "user-8", photographerName: "Lisa Park", url: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=800&h=600&fit=crop", thumbnailUrl: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=300&h=300&fit=crop", uploadedAt: "2026-05-10T11:00:00Z", downloads: 21, revenue: 0, featured: false, matchedFaces: [] },
];

export const mockEnrollments: FaceEnrollment[] = [
  { userId: "user-1", eventId: "evt-3", enrolledAt: "2026-04-16T08:05:00Z", selfieUrl: "" },
  { userId: "user-1", eventId: "evt-5", enrolledAt: "2026-04-11T17:05:00Z", selfieUrl: "" },
];

export const mockNotifications: Notification[] = [
  { id: "n-1", eventId: "evt-3", message: "3 new photos of you were found in City Marathon 2026!", type: "photo_match", read: false, createdAt: "2026-07-01T09:00:00Z" },
  { id: "n-2", eventId: "evt-2", message: "Your photos from TechCon After Party were downloaded 89 times.", type: "download", read: false, createdAt: "2026-05-21T10:00:00Z" },
  { id: "n-3", eventId: "evt-1", message: "New photographer joined Sarah & Mike's Wedding.", type: "join_request", read: true, createdAt: "2026-06-10T14:00:00Z" },
  { id: "n-4", eventId: "evt-1", message: "45 new photos uploaded to Sarah & Mike's Wedding.", type: "new_photos", read: true, createdAt: "2026-06-15T16:00:00Z" },
];
