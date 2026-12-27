import type { MetadataRoute } from 'next';
import { getCuisines } from '@/lib/taxonomy';
import { getPublishedPosts, publishedAt } from '@/lib/blog';

// Re-checked every 5 minutes on the live site, so a post appears within minutes of its publishAt time without a rebuild.
export const revalidate = 300;

const SITE_URL = 'https://cuisinesbycountry.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const cuisines = getCuisines();

  const homeEntry: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  const cuisineEntries: MetadataRoute.Sitemap = cuisines.map((cuisine) => ({
    url: `${SITE_URL}/cuisine/${cuisine.slug}`,
    changeFrequency: 'weekly',
    priority: 0.8,
  }));

  const categoryEntries: MetadataRoute.Sitemap = cuisines.flatMap((cuisine) =>
    cuisine.categories.map((category) => ({
      url: `${SITE_URL}/cuisine/${cuisine.slug}/${category.slug}`,
      changeFrequency: 'weekly' as const,
      priority: 0.6,
    }))
  );

  const recipeEntries: MetadataRoute.Sitemap = cuisines.flatMap((cuisine) =>
    cuisine.categories.flatMap((category) =>
      category.recipes.map((recipe) => ({
        url: `${SITE_URL}/cuisine/${cuisine.slug}/${category.slug}/${recipe.slug}`,
        changeFrequency: 'monthly' as const,
        priority: 0.5,
      }))
    )
  );

  const posts = getPublishedPosts();
  const blogEntries: MetadataRoute.Sitemap = posts.length
    ? [
        { url: `${SITE_URL}/blog`, changeFrequency: 'daily', priority: 0.8 },
        ...posts.map((p) => ({
          url: `${SITE_URL}/blog/${p.slug}`,
          lastModified: new Date(p.updatedAt ?? publishedAt(p)),
          changeFrequency: 'monthly' as const,
          priority: 0.7,
        })),
      ]
    : [];

  return [...homeEntry, ...cuisineEntries, ...categoryEntries, ...recipeEntries, ...blogEntries];
}
