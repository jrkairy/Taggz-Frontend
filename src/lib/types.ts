export type EventType = "party" | "wedding" | "sports" | "corporate" | "concert" | "birthday" | "other";

export type UserRole = "host" | "photographer" | "attendee";

export interface Event {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  type: EventType;
  code: string;
  hostId: string;
  coverImage: string;
  description: string;
  pricing: EventPricing;
  requireApproval: boolean;
  createdAt: string;
}

export interface EventPricing {
  model: "free" | "per-photo" | "per-pack";
  pricePerPhoto: number;
  pricePerPack: number;
  packSize: number;
  currency: string;
}

export interface EventMember {
  userId: string;
  eventId: string;
  role: UserRole;
  joinedAt: string;
  approved: boolean;
}

export interface Photo {
  id: string;
  eventId: string;
  photographerId: string;
  photographerName: string;
  url: string;
  thumbnailUrl: string;
  uploadedAt: string;
  downloads: number;
  revenue: number;
  featured: boolean;
  matchedFaces: string[]; // userIds matched by AI
}

export interface FaceEnrollment {
  userId: string;
  eventId: string;
  enrolledAt: string;
  selfieUrl: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  bio: string;
  payoutMethod: string;
  payoutEmail: string;
}

export interface EventStats {
  attendeeCount: number;
  photographerCount: number;
  photoCount: number;
  totalDownloads: number;
  totalRevenue: number;
}

export interface Notification {
  id: string;
  eventId: string;
  message: string;
  type: "new_photos" | "photo_match" | "download" | "join_request" | "general";
  read: boolean;
  createdAt: string;
}
