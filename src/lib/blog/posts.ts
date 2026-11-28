export * from "./types";
export * from "./articles";

import { allPosts } from "./articles";
import type { BlogPost, BlogPostSummary } from "./types";

/**
 * Returns all post slugs from allPosts array
 */
export function getAllSlugs(): string[] {
  return allPosts.map((post) => post.slug);
}

/**
 * Returns a single post by slug
 */
export function getPost(slug: string): BlogPost | undefined {
  return allPosts.find((post) => post.slug === slug);
}

/**
 * Returns related posts based on shared tags
 */
export function getRelatedPosts(slug: string, count: number = 3): BlogPost[] {
  const post = getPost(slug);
  if (!post) return [];

  const postTags = new Set(post.tags);
  const scored = allPosts
    .filter((p) => p.slug !== slug)
    .map((p) => ({
      post: p,
      score: p.tags.filter((t) => postTags.has(t)).length,
    }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, count)
    .map((s) => s.post);

  // If not enough tag matches, fill with recent posts
  if (scored.length < count) {
    const recent = allPosts
      .filter((p) => p.slug !== slug && !scored.some((s) => s.slug === p.slug))
      .sort((a, b) => b.date.localeCompare(a.date))
      .slice(0, count - scored.length);
    return [...scored, ...recent];
  }

  return scored;
}

/**
 * Returns all unique tags across all posts
 */
export function getAllTags(): string[] {
  const tags = new Set<string>();
  allPosts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
  return Array.from(tags).sort();
}

/**
 * Returns posts filtered by tag
 */
export function getPostsByTag(tag: string): BlogPost[] {
  const decoded = decodeURIComponent(tag);
  return allPosts
    .filter((post) => post.tags.includes(decoded))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * Export all posts array
 */
export const posts = allPosts;

/**
 * Convert BlogPost to BlogPostSummary (already exported from types via re-export)
 */
export { toPostSummary } from "./types";