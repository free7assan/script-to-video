import type { MetadataRoute } from "next";
import { getAllSlugs, getAllTags, getPost, getPostsByTag, posts as allPosts } from "@/lib/blog/posts";
import { SITE_URL } from "@/lib/site";

const MIN_TAG_POSTS = 3;
const ARCHIVE_PAGE_SIZE = 24;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const archivePages = Math.max(
    1,
    Math.ceil(allPosts.length / ARCHIVE_PAGE_SIZE),
  );

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE_URL}/pricing`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    ...Array.from({ length: archivePages }, (_, i) => ({
      url: `${SITE_URL}/blog/page/${i + 1}`,
      lastModified: now,
      changeFrequency: "daily" as const,
      priority: 0.5,
    })),
  ];

  const posts: MetadataRoute.Sitemap = getAllSlugs().map((slug) => {
    const post = getPost(slug);
    return {
      url: `${SITE_URL}/blog/${slug}`,
      lastModified: post ? new Date(post.date) : now,
      changeFrequency: "monthly",
      priority: 0.6,
    };
  });

  const tags: MetadataRoute.Sitemap = getAllTags()
    .filter((tag) => getPostsByTag(tag).length >= MIN_TAG_POSTS)
    .map((tag) => ({
      url: `${SITE_URL}/blog/tag/${encodeURIComponent(tag)}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.5,
    }));

  return [...staticRoutes, ...posts, ...tags];
}
