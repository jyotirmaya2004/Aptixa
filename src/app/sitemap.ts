import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://aptixa.jyotirmayabehera.com';

  return [
    {
      url: baseUrl,
      lastModified: new Date('2026-10-13'),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/practice`,
      lastModified: new Date('2026-10-13'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/lessons`,
      lastModified: new Date('2026-11-20'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/lessons/quantitative-aptitude`,
      lastModified: new Date('2026-11-20'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/lessons/arun-sharma-lr`,
      lastModified: new Date('2026-11-20'),
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/current-affairs`,
      lastModified: new Date('2026-10-13'),
      changeFrequency: 'daily',
      priority: 0.8,
    },
  ];
}
