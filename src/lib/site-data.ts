import { cache } from "react";
import config from "@payload-config";
import { getPayload, type CollectionSlug } from "payload";
import type { Media } from "@/payload-types";

// Reads what staff edit in /admin (website.ts) with a visitor's access rights, so drafts never show.
// Each read runs once per page view, however many sections ask for it.
// shortcut: every view reads the database, add OpenNext's cache if traffic makes pages slow.

export const getSite = cache(async () => (await getPayload({ config })).findGlobal({ slug: "site-settings", overrideAccess: false }));

const list = <S extends CollectionSlug>(collection: S, sort: string) =>
  cache(async () => (await (await getPayload({ config })).find({ collection, sort, pagination: false, overrideAccess: false })).docs);

export const getProgrammes = list("programmes", "_order");
export const getHighlights = list("highlights", "_order");
export const getFacilities = list("facilities", "_order");
export const getTestimonials = list("testimonials", "_order");
export const getFaqs = list("faqs", "_order");
export const getGallery = list("gallery", "_order");
export const getArticles = list("articles", "-publishedAt");
export const getPages = list("pages", "createdAt");

type Photo = number | Media | null | undefined;
export const photoUrl = (photo: Photo, stock?: string | null) => (photo && typeof photo === "object" && photo.url) || stock || undefined;

/** Splits a "one per line" field. */
export const lines = (text?: string | null) => (text ?? "").split("\n").map((l) => l.trim()).filter(Boolean);

export const articleDate = (iso?: string | null) => new Date(iso ?? 0).toLocaleDateString("en-IN", { dateStyle: "medium", timeZone: "Asia/Kolkata" });
