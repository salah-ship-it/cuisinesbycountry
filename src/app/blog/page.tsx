import type { Metadata } from 'next';
import Link from 'next/link';
import { getPublishedPosts, publishedAt } from '@/lib/blog';

// Re-checked every 5 minutes on the live site, so a post appears within minutes of its publishAt time without a rebuild.
export const revalidate = 300;

export const metadata: Metadata = {
  title: 'Blog: World Food Guides, Dish Stories and Techniques',
  description: 'Guides to world cuisines, the stories behind classic dishes, and cooking techniques explained step by step.',
  alternates: { canonical: '/blog' },
};

export default function BlogIndex() {
  const posts = getPublishedPosts();
  return (
    <main className="max-w-5xl mx-auto px-6 py-14">
      <h1 className="font-display text-4xl font-semibold text-charcoal mb-3">The Cuisines By Country Blog</h1>
      <p className="text-charcoal/70 mb-10 max-w-2xl">Guides to world cuisines, the stories behind classic dishes, and techniques explained step by step.</p>
      {posts.length === 0 ? (
        <p className="text-charcoal/60">The first articles are on their way.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className="group rounded-2xl border border-terracotta/15 bg-white p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <span className="text-xs font-semibold uppercase tracking-widest text-olive mb-2">{p.category}</span>
              <h2 className="font-display text-xl font-semibold text-charcoal group-hover:text-terracotta transition-colors mb-2">{p.title}</h2>
              <p className="text-sm text-charcoal/70 flex-1">{p.excerpt}</p>
              <time dateTime={publishedAt(p)} className="mt-4 text-xs text-charcoal/50">
                {new Date(publishedAt(p)).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
              </time>
            </Link>
          ))}
        </div>
      )}
    </main>
  );
}
