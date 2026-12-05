import { cache } from "react";
import { fallbackAnnouncements, localStories, type NewsStory } from "@/data/news";
import { additionalStories, originalPhotos, photo, photoCredits, photoDescriptions } from "@/data/edition-extras";
import { initialBodies } from "@/data/legacy-edition";
import { getSupabase } from "@/lib/supabase";
import { safeImage, safeLink } from "@/lib/media";

const editionStories = [
  ...localStories.map((story) => ({
    ...story,
    image: photo(originalPhotos[story.id]),
    imageAlt: photoDescriptions[originalPhotos[story.id]],
    imageCredit: photoCredits[originalPhotos[story.id]],
  })),
  ...additionalStories,
];
const bySlug = new Map(editionStories.map((story) => [story.slug, story]));

export function belongsToPrintEdition(story: NewsStory) {
  return bySlug.get(story.slug)?.page === story.page;
}

type RemoteArticle = {
  id: string;
  slug: string;
  title: string;
  category: string;
  page_number: number | null;
  excerpt: string | null;
  body: string | null;
  image_url: string | null;
  image_alt?: string | null;
  kicker: string | null;
  read_time: string | null;
  featured: boolean | null;
};

export type Announcement = {
  id: string;
  title: string;
  message: string;
  image: string | null;
  imageAlt?: string;
  href: string | null;
  placement: string;
};

function mapRemoteArticle(article: RemoteArticle): NewsStory {
  const original = bySlug.get(article.slug);
  const legacyImage = localStories.find((story) => story.slug === article.slug)?.image;
  const image = original && article.image_url === legacyImage
    ? original.image : safeImage(article.image_url) ?? original?.image ?? photo("portada");
  const initialBody = original && initialBodies[article.slug] === article.body;
  const initialDroughtTitle = article.title === "La sequía retrasa la siembra y las heladas amenazan las cosechas";
  return {
    id: article.id,
    slug: article.slug,
    title: initialBody && initialDroughtTitle ? original.title : article.title,
    category: article.category,
    page: article.page_number ?? 0,
    excerpt: article.excerpt ?? "",
    body: original && (initialBody || !article.body)
      ? original.body : (article.body ?? "").split(/\n\s*\n/).filter(Boolean),
    image,
    imageAlt: article.image_alt ?? (image === original?.image ? original?.imageAlt : undefined),
    imageCredit: image === original?.image ? original?.imageCredit : undefined,
    kicker: article.kicker ?? undefined,
    readTime: article.read_time ?? "3 min",
    featured: article.featured ?? false,
  };
}

export const getStories = cache(async (): Promise<NewsStory[]> => {
  const supabase = getSupabase();
  if (!supabase) return editionStories;
  const { data, error } = await supabase.from("articles").select("*").eq("status", "published")
    .order("published_at", { ascending: false }).order("page_number", { ascending: true, nullsFirst: false })
    .abortSignal(AbortSignal.timeout(2500));
  if (error || !data || data.length === 0) return editionStories;
  const stories = (data as RemoteArticle[]).map(mapRemoteArticle);
  const published = new Set(stories.map((story) => story.slug));
  return [...stories, ...additionalStories.filter((story) => !published.has(story.slug))];
});

export async function getStory(slug: string) {
  return (await getStories()).find((story) => story.slug === slug) ?? null;
}

export const getAnnouncements = cache(async (): Promise<Announcement[]> => {
  const supabase = getSupabase();
  const fallback = fallbackAnnouncements.map((ad, i) => ({ ...ad, image: photo(i ? "santa" : "portada") }));
  if (!supabase) return fallback;
  const { data, error } = await supabase.from("announcements").select("*").eq("status", "published")
    .order("created_at", { ascending: false }).abortSignal(AbortSignal.timeout(2500));
  if (error || !data || data.length === 0) return fallback;
  return data.map((item) => ({
    id: item.id as string,
    title: item.title as string,
    message: item.message as string,
    image: item.image_url === "/images/vacas/page-16.jpg" ? photo("portada")
      : item.image_url === "/images/vacas/page-08.jpg" ? photo("santa") : safeImage(item.image_url),
    imageAlt: item.image_alt ?? undefined,
    href: safeLink(item.href),
    placement: item.placement ?? "home",
  }));
});
