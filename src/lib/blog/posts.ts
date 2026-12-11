export * from "./types";
export * from "./articles";

import { allPosts } from "./articles";
import type { BlogPost, BlogPostSummary } from "./types";

/**
 * Year, numeric and version suffixes that duplicate an otherwise identical slug
 * (`-2025`, `-3-0`, `-v2`). Stripping them groups variants into one family.
 */
const VARIANT_SUFFIX = /-(?:19|20)\d{2}(?=-|$)|-\d+-\d+(?=-|$)|-v\d+(?=-|$)/g;

function familyKey(slug: string): string {
  return slug
    .replace(VARIANT_SUFFIX, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function isBetterCanonical(candidate: string, current: string, key: string): boolean {
  const candidateExact = candidate === key;
  const currentExact = current === key;
  if (candidateExact !== currentExact) return candidateExact;
  if (candidate.length !== current.length) return candidate.length < current.length;
  return candidate < current;
}

const canonicalByFamily = new Map<string, string>();
for (const post of allPosts) {
  const key = familyKey(post.slug);
  const current = canonicalByFamily.get(key);
  if (!current || isBetterCanonical(post.slug, current, key)) {
    canonicalByFamily.set(key, post.slug);
  }
}

/**
 * Canonical slug for any variant. Returns the input when it is already canonical
 * or unknown, so callers can compare and redirect only when they differ.
 */
export function getCanonicalSlug(slug: string): string {
  return canonicalByFamily.get(familyKey(slug)) ?? slug;
}

/**
 * Returns every canonical post slug, deduplicated. Variant slugs are excluded so
 * the sitemap and static params never emit duplicates.
 */
export function getAllSlugs(): string[] {
  return Array.from(new Set(canonicalByFamily.values()));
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
  const scored = posts
    .filter((p) => p.slug !== getCanonicalSlug(slug))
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
    const recent = posts
      .filter((p) => p.slug !== getCanonicalSlug(slug) && !scored.some((s) => s.slug === p.slug))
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
 * Returns posts filtered by tag, with slugs rewritten to their canonical form.
 */
export function getPostsByTag(tag: string): BlogPost[] {
  const decoded = decodeURIComponent(tag);
  return allPosts
    .filter((post) => post.tags.includes(decoded))
    .map((post) => ({ ...post, slug: getCanonicalSlug(post.slug) }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/**
 * All posts with canonical slugs, deduplicated by slug.
 */
export const posts: BlogPost[] = (() => {
  const seen = new Set<string>();
  const result: BlogPost[] = [];
  for (const post of allPosts) {
    const slug = getCanonicalSlug(post.slug);
    if (seen.has(slug)) continue;
    seen.add(slug);
    result.push(slug === post.slug ? post : { ...post, slug });
  }
  return result;
})();

/**
 * Convert BlogPost to BlogPostSummary (already exported from types via re-export)
 */
export { toPostSummary } from "./types";