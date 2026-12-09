import { bundledArticles } from '../mock/bundled-articles.ts';

const tags = new Map(bundledArticles.flatMap(article => article.tags).map(tag => [tag.slug, tag]));

export function readDemoArticleTags(raw: unknown): string[] | undefined {
  if (!Array.isArray(raw) || raw.length > 20 || new Set(raw).size !== raw.length) return;
  if (!raw.every((slug): slug is string => typeof slug === 'string' && tags.has(slug))) return;
  return raw;
}

export function demoArticleTags(slugs: readonly string[]) {
  return slugs.flatMap(slug => {
    const tag = tags.get(slug);
    return tag ? [tag] : [];
  });
}
