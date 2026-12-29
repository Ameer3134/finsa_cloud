// Reads announcements from the database (server only, so only logged-in pages can show them).
// The list is remembered for 10 minutes, and forgotten at once when an admin posts or deletes one.
import "server-only";
import { cache } from "react";
import { unstable_cache } from "next/cache";
import { adminDb, hasAdmin } from "@/lib/firebase-admin";

export type Announcement = {
  id: string;
  title: string;
  body: string;
  imageUrl: string | null;
  pinned: boolean;
  createdAt: string; // ISO date text
};

// The real database read. If it fails it throws, so a failure is never remembered.
async function loadAnnouncements(): Promise<Announcement[]> {
  const snap = await adminDb().collection("announcements").orderBy("createdAt", "desc").limit(20).get();
  const list = snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      title: String(data.title ?? ""),
      body: String(data.body ?? ""),
      imageUrl: (data.imageUrl as string | null) ?? null,
      pinned: data.pinned === true,
      createdAt: (data.createdAt?.toDate?.() ?? new Date()).toISOString(),
    };
  });
  return list.sort((a, b) => Number(b.pinned) - Number(a.pinned));
}

// The remembered copy. The tag "announcements" is how app/actions.ts tells it to refresh.
const remembered = unstable_cache(loadAnnouncements, ["announcements-list"], {
  tags: ["announcements"],
  revalidate: 600, // 600 seconds = 10 minutes
});

// Latest 20, pinned first. cache() also shares the answer between parts of the same page.
export const getAnnouncements = cache(async (): Promise<Announcement[]> => {
  if (!hasAdmin()) return [];
  try {
    return await remembered();
  } catch (err) {
    console.error("[announcements]", err);
    return [];
  }
});