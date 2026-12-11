import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BlogCard } from "@/components/blog/BlogCard";
import { getBlogIcon } from "@/lib/blog/iconRegistry";
import { posts, type BlogPostMeta } from "@/lib/blog/posts";
import { SITE_LOCALE } from "@/lib/site";

const PAGE_SIZE = 24;

const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));

function toMeta(post: (typeof sorted)[number]): BlogPostMeta {
  return {
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    author: post.author,
    tags: post.tags,
    readTime: post.readTime,
    accent: post.accent,
    icon: getBlogIcon(post.icon.displayName ?? ""),
  };
}

export function generateStaticParams() {
  return Array.from({ length: totalPages }, (_, i) => ({
    page: String(i + 1),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 1 || n > totalPages) {
    return { title: "Page Not Found — GoScript Blog", robots: { index: false, follow: false } };
  }
  const title = `GoScript Journal — Page ${n}`;
  const description = `Page ${n} of ${totalPages} from the GoScript Journal: hooks, retention, packaging and the workflows behind videos that perform.`;
  return {
    title,
    description,
    alternates: {
      canonical: `/blog/page/${n}`,
      languages: {
        "en-US": `/blog/page/${n}`,
        "x-default": `/blog/page/${n}`,
      },
    },
    openGraph: {
      type: "website",
      locale: SITE_LOCALE,
      title,
      description,
      url: `/blog/page/${n}`,
    },
  };
}

export default async function BlogArchivePage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const n = Number(page);
  if (!Number.isInteger(n) || n < 1 || n > totalPages) notFound();

  const start = (n - 1) * PAGE_SIZE;
  const items = sorted.slice(start, start + PAGE_SIZE).map(toMeta);

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <nav className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
        <Link href="/blog" className="hover:text-foreground transition-colors">
          Journal
        </Link>
        <span aria-hidden>/</span>
        <span>Page {n}</span>
      </nav>

      <h1 className="text-3xl sm:text-4xl font-display font-bold tracking-tight mb-2">
        GoScript Journal — Page {n}
      </h1>
      <p className="text-sm text-muted-foreground mb-10">
        {sorted.length.toLocaleString("en-US")} articles across {totalPages} pages.
      </p>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>

      <nav className="flex items-center justify-between mt-12" aria-label="Pagination">
        {n > 1 ? (
          <Link
            href={`/blog/page/${n - 1}`}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-border text-sm hover:bg-black/[0.03] transition-colors"
            rel="prev"
          >
            <ArrowLeft className="w-4 h-4" />
            Previous
          </Link>
        ) : (
          <span />
        )}
        <span className="text-xs text-muted-foreground">
          {n} / {totalPages}
        </span>
        {n < totalPages ? (
          <Link
            href={`/blog/page/${n + 1}`}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-lg border border-border text-sm hover:bg-black/[0.03] transition-colors"
            rel="next"
          >
            Next
            <ArrowRight className="w-4 h-4" />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
