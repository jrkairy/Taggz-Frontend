"use client";

import { create } from "zustand";
import type { User, Event, EventMember, Photo, FaceEnrollment, Notification, UserRole } from "./types";
import { mockEvents, mockUser, mockMembers, mockPhotos, mockEnrollments, mockNotifications, mockMemberNames } from "./mock-data";

interface AppState {
  user: User | null;
  isAuthenticated: boolean;
  events: Event[];
  members: EventMember[];
  photos: Photo[];
  enrollments: FaceEnrollment[];
  notifications: Notification[];

  // Auth
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  logout: () => void;

  // Events
  getMyEvents: (role?: UserRole) => { event: Event; role: UserRole }[];
  getEventById: (id: string) => Event | undefined;
  getMyRoleInEvent: (eventId: string) => UserRole | null;
  createEvent: (event: Omit<Event, "id" | "hostId" | "code" | "createdAt">) => Event;
  joinEvent: (code: string, role: UserRole) => Event | null;

  // Photos
  getEventPhotos: (eventId: string) => Photo[];
  getMyPhotosInEvent: (eventId: string) => Photo[];
  getMyMatchedPhotos: (eventId: string) => Photo[];
  getAllMyMatchedPhotos: () => { photo: Photo; event: Event }[];
  uploadPhoto: (eventId: string, url: string) => void;
  bulkUploadPhotos: (eventId: string, urls: string[]) => void;
  toggleFeatured: (photoId: string) => void;
  deletePhoto: (photoId: string) => void;

  // Members
  getEventMembers: (eventId: string) => (EventMember & { name: string })[];
  removeMember: (eventId: string, userId: string) => void;
  approveMember: (eventId: string, userId: string) => void;
  getMemberName: (userId: string) => string;

  // Stories
  getEventStories: () => { event: Event; role: UserRole; recentPhotos: Photo[]; totalNew: number }[];

  // Face enrollment
  isEnrolled: (eventId: string) => boolean;
  enrollFace: (eventId: string) => void;

  // Stats
  getEventStats: (eventId: string) => { attendees: number; photographers: number; photos: number; downloads: number; revenue: number };
  getMyEarnings: (eventId: string) => { photos: number; downloads: number; revenue: number };

  // Notifications
  getUnreadCount: () => number;
  markNotificationRead: (id: string) => void;
}

function generateCode(): string {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export const useAppStore = create<AppState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  events: mockEvents,
  members: mockMembers,
  photos: mockPhotos,
  enrollments: mockEnrollments,
  notifications: mockNotifications,

  login: () => {
    set({ user: mockUser, isAuthenticated: true });
  },

  signup: (name: string) => {
    set({ user: { ...mockUser, name }, isAuthenticated: true });
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  getMyEvents: (role?: UserRole) => {
    const { user, members, events } = get();
    if (!user) return [];
    const myMembers = members.filter(
      (m) => m.userId === user.id && (!role || m.role === role)
    );
    return myMembers
      .map((m) => {
        const event = events.find((e) => e.id === m.eventId);
        return event ? { event, role: m.role } : null;
      })
      .filter(Boolean) as { event: Event; role: UserRole }[];
  },

  getEventById: (id: string) => get().events.find((e) => e.id === id),

  getMyRoleInEvent: (eventId: string) => {
    const { user, members } = get();
    if (!user) return null;
    const member = members.find((m) => m.userId === user.id && m.eventId === eventId);
    return member?.role ?? null;
  },

  createEvent: (eventData) => {
    const { user } = get();
    const newEvent: Event = {
      ...eventData,
      id: `evt-${Date.now()}`,
      hostId: user?.id || "",
      code: generateCode(),
      createdAt: new Date().toISOString(),
    };
    const newMember: EventMember = {
      userId: user?.id || "",
      eventId: newEvent.id,
      role: "host",
      joinedAt: new Date().toISOString(),
      approved: true,
    };
    set((state) => ({
      events: [...state.events, newEvent],
      members: [...state.members, newMember],
    }));
    return newEvent;
  },

  joinEvent: (code: string, role: UserRole) => {
    const { user, events, members } = get();
    if (!user) return null;
    const event = events.find((e) => e.code.toUpperCase() === code.toUpperCase());
    if (!event) return null;
    const alreadyJoined = members.find((m) => m.userId === user.id && m.eventId === event.id);
    if (alreadyJoined) return event;
    const newMember: EventMember = {
      userId: user.id,
      eventId: event.id,
      role,
      joinedAt: new Date().toISOString(),
      approved: !event.requireApproval || role === "attendee",
    };
    set((state) => ({ members: [...state.members, newMember] }));
    return event;
  },

  getEventPhotos: (eventId: string) => {
    return get().photos.filter((p) => p.eventId === eventId);
  },

  getMyPhotosInEvent: (eventId: string) => {
    const { user, photos } = get();
    if (!user) return [];
    return photos.filter((p) => p.eventId === eventId && p.photographerId === user.id);
  },

  getMyMatchedPhotos: (eventId: string) => {
    const { user, photos } = get();
    if (!user) return [];
    return photos.filter((p) => p.eventId === eventId && p.matchedFaces.includes(user.id));
  },

  getAllMyMatchedPhotos: () => {
    const { user, photos, events } = get();
    if (!user) return [];
    return photos
      .filter((p) => p.matchedFaces.includes(user.id))
      .map((photo) => {
        const event = events.find((e) => e.id === photo.eventId);
        return event ? { photo, event } : null;
      })
      .filter(Boolean) as { photo: Photo; event: Event }[];
  },

  uploadPhoto: (eventId: string, url: string) => {
    const { user } = get();
    if (!user) return;
    const newPhoto: Photo = {
      id: `p-${Date.now()}`,
      eventId,
      photographerId: user.id,
      photographerName: user.name,
      url,
      thumbnailUrl: url.replace("w=800", "w=300").replace("h=600", "h=300"),
      uploadedAt: new Date().toISOString(),
      downloads: 0,
      revenue: 0,
      featured: false,
      matchedFaces: [],
    };
    set((state) => ({ photos: [...state.photos, newPhoto] }));
  },

  bulkUploadPhotos: (eventId: string, urls: string[]) => {
    const { user } = get();
    if (!user) return;
    const newPhotos: Photo[] = urls.map((url, i) => ({
      id: `p-${Date.now()}-${i}`,
      eventId,
      photographerId: user.id,
      photographerName: user.name,
      url,
      thumbnailUrl: url.replace("w=800", "w=300").replace("h=600", "h=300"),
      uploadedAt: new Date().toISOString(),
      downloads: 0,
      revenue: 0,
      featured: false,
      matchedFaces: [],
    }));
    set((state) => ({ photos: [...state.photos, ...newPhotos] }));
  },

  toggleFeatured: (photoId: string) => {
    set((state) => ({
      photos: state.photos.map((p) =>
        p.id === photoId ? { ...p, featured: !p.featured } : p
      ),
    }));
  },

  deletePhoto: (photoId: string) => {
    set((state) => ({
      photos: state.photos.filter((p) => p.id !== photoId),
    }));
  },

  isEnrolled: (eventId: string) => {
    const { user, enrollments } = get();
    if (!user) return false;
    return enrollments.some((e) => e.userId === user.id && e.eventId === eventId);
  },

  enrollFace: (eventId: string) => {
    const { user } = get();
    if (!user) return;
    const enrollment: FaceEnrollment = {
      userId: user.id,
      eventId,
      enrolledAt: new Date().toISOString(),
      selfieUrl: "",
    };
    set((state) => ({ enrollments: [...state.enrollments, enrollment] }));
  },

  getEventStats: (eventId: string) => {
    const { members, photos } = get();
    const eventMembers = members.filter((m) => m.eventId === eventId);
    const eventPhotos = photos.filter((p) => p.eventId === eventId);
    return {
      attendees: eventMembers.filter((m) => m.role === "attendee").length,
      photographers: eventMembers.filter((m) => m.role === "photographer").length,
      photos: eventPhotos.length,
      downloads: eventPhotos.reduce((sum, p) => sum + p.downloads, 0),
      revenue: eventPhotos.reduce((sum, p) => sum + p.revenue, 0),
    };
  },

  getMyEarnings: (eventId: string) => {
    const { user, photos } = get();
    if (!user) return { photos: 0, downloads: 0, revenue: 0 };
    const myPhotos = photos.filter((p) => p.eventId === eventId && p.photographerId === user.id);
    return {
      photos: myPhotos.length,
      downloads: myPhotos.reduce((sum, p) => sum + p.downloads, 0),
      revenue: myPhotos.reduce((sum, p) => sum + p.revenue, 0),
    };
  },

  getEventStories: () => {
    const { user, members, events, photos } = get();
    if (!user) return [];
    const myMembers = members.filter((m) => m.userId === user.id);
    return myMembers
      .map((m) => {
        const event = events.find((e) => e.id === m.eventId);
        if (!event) return null;
        const eventPhotos = photos.filter((p) => p.eventId === event.id);
        const sorted = [...eventPhotos].sort(
          (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
        );
        return {
          event,
          role: m.role,
          recentPhotos: sorted.slice(0, 10),
          totalNew: sorted.length,
        };
      })
      .filter((s): s is NonNullable<typeof s> => s !== null && s.recentPhotos.length > 0)
      .sort((a, b) => {
        const aTime = new Date(a.recentPhotos[0].uploadedAt).getTime();
        const bTime = new Date(b.recentPhotos[0].uploadedAt).getTime();
        return bTime - aTime;
      });
  },

  getEventMembers: (eventId: string) => {
    const members = get().members.filter((m) => m.eventId === eventId);
    return members.map((m) => ({
      ...m,
      name: mockMemberNames[m.userId] || `User ${m.userId}`,
    }));
  },

  removeMember: (eventId: string, userId: string) => {
    set((state) => ({
      members: state.members.filter((m) => !(m.eventId === eventId && m.userId === userId)),
    }));
  },

  approveMember: (eventId: string, userId: string) => {
    set((state) => ({
      members: state.members.map((m) =>
        m.eventId === eventId && m.userId === userId ? { ...m, approved: true } : m
      ),
    }));
  },

  getMemberName: (userId: string) => {
    return mockMemberNames[userId] || `User ${userId}`;
  },

  getUnreadCount: () => {
    return get().notifications.filter((n) => !n.read).length;
  },

  markNotificationRead: (id: string) => {
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  },
}));
