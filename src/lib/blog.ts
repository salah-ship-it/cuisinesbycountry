import fs from 'node:fs';
import path from 'node:path';

export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  publishAt?: string;
  updatedAt?: string;
  category: string;
  cuisine?: string;
  excerpt: string;
  content: string;
  heroImage?: string;
  heroCredit?: string;
  relatedRecipes?: { title: string; href: string }[];
  faq?: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
};

const BLOG_DIR = path.join(process.cwd(), 'data', 'blog');

export function publishedAt(post: BlogPost): string {
  return post.publishAt ?? `${post.date}T00:00:00+00:00`;
}

function readAll(): BlogPost[] {
  try {
    return fs
      .readdirSync(BLOG_DIR)
      .filter((f) => f.endsWith('.json'))
      .map((f) => JSON.parse(fs.readFileSync(path.join(BLOG_DIR, f), 'utf-8')) as BlogPost);
  } catch {
    return [];
  }
}

/** Published posts only (publishAt in the past), newest first. */
export function getPublishedPosts(now: Date = new Date()): BlogPost[] {
  return readAll()
    .filter((p) => new Date(publishedAt(p)).getTime() <= now.getTime())
    .sort((a, b) => publishedAt(b).localeCompare(publishedAt(a)));
}

export function getPublishedPost(slug: string): BlogPost | null {
  return getPublishedPosts().find((p) => p.slug === slug) ?? null;
}
