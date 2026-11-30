import { discipleLive } from '../lib/launch';
export const revalidate = 300;
export default function sitemap() {
  const base = 'https://www.strategycoin.io';
  const now = new Date();
  const pages = [
    { url: base + '/', lastModified: now, changeFrequency: 'hourly', priority: 1 },
    { url: base + '/strategy', lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: base + '/mstr', lastModified: now, changeFrequency: 'hourly', priority: 0.9 },
    { url: base + '/8k', lastModified: now, changeFrequency: 'daily', priority: 0.7 }
  ];
  if (discipleLive(now.getTime(), process.env.VERCEL_ENV)) pages.splice(3, 0, { url: base + '/disciple', lastModified: now, changeFrequency: 'weekly', priority: 0.8 });
  return pages;
}
