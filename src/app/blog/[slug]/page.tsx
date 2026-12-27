import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleBody from '@/components/ArticleBody';
import { getPublishedPost, getPublishedPosts, publishedAt } from '@/lib/blog';
import { SITE_NAME, SITE_URL } from '@/lib/site';

// Posts scheduled after the last build render on first request once their time has passed.
export const dynamicParams = true;
// Re-checked every 5 minutes on the live site, so a post appears within minutes of its publishAt time without a rebuild.
export const revalidate = 300;

export async function generateStaticParams() {
  return getPublishedPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPublishedPost(slug);
  if (!post) return {};
  return {
    title: post.metaTitle,
    description: post.metaDescription,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.metaTitle,
      description: post.metaDescription,
      url: `/blog/${post.slug}`,
      type: 'article',
      ...(post.heroImage ? { images: [{ url: post.heroImage, alt: post.title }] } : {}),
    },
    twitter: { card: 'summary_large_image', title: post.metaTitle, description: post.metaDescription },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPublishedPost(slug);
  if (!post) notFound();
  const url = `${SITE_URL}/blog/${post.slug}`;
  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    url,
    mainEntityOfPage: url,
    inLanguage: 'en',
    datePublished: publishedAt(post),
    dateModified: post.updatedAt ?? publishedAt(post),
    ...(post.heroImage ? { image: post.heroImage } : {}),
    author: { '@type': 'Organization', name: `${SITE_NAME} Kitchen`, url: SITE_URL },
    publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL, logo: `${SITE_URL}/icon.svg` },
  };
  const faqSchema = post.faq && post.faq.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: post.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null;
  return (
    <main className="max-w-3xl mx-auto px-6 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, '\\u003c') }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, '\\u003c') }} />}
      <nav className="text-sm text-charcoal/60 mb-6"><Link href="/" className="hover:text-terracotta">Home</Link> › <Link href="/blog" className="hover:text-terracotta">Blog</Link></nav>
      <p className="text-xs font-semibold uppercase tracking-widest text-olive mb-3">{post.category}</p>
      <h1 className="font-display text-4xl font-semibold leading-tight text-charcoal mb-4">{post.title}</h1>
      <time dateTime={publishedAt(post)} className="block text-sm text-charcoal/50 mb-8">
        {new Date(publishedAt(post)).toLocaleDateString('en-GB', { year: 'numeric', month: 'long', day: 'numeric' })}
      </time>
      {post.heroImage && (
        <figure className="mb-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.heroImage} alt={post.title} className="w-full rounded-2xl" />
          {post.heroCredit && <figcaption className="text-xs text-charcoal/50 mt-2">{post.heroCredit}</figcaption>}
        </figure>
      )}
      <p className="text-lg text-charcoal/80 border-l-4 border-saffron pl-4 mb-8">{post.excerpt}</p>
      <ArticleBody content={post.content} />
      {post.faq && post.faq.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold mb-4">Questions people ask</h2>
          <dl className="space-y-4">
            {post.faq.map((f, i) => (
              <div key={i} className="rounded-xl border border-terracotta/15 bg-white px-5 py-4">
                <dt className="font-semibold text-charcoal mb-1">{f.q}</dt>
                <dd className="text-charcoal/80">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {post.relatedRecipes && post.relatedRecipes.length > 0 && (
        <section className="mt-12">
          <h2 className="font-display text-2xl font-semibold mb-4">Recipes to try</h2>
          <ul className="space-y-2">
            {post.relatedRecipes.map((r) => (
              <li key={r.href}><Link href={r.href} className="text-terracotta underline hover:text-charcoal">{r.title}</Link></li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
