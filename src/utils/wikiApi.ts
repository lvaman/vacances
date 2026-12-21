// Charge paresseusement les vignettes & résumés depuis l'API publique Wikipedia FR (sans clé).
import { getCached, setCached } from './cache';

export interface WikiSummary {
  title: string;
  extract: string;
  thumbnail?: string;
  url: string;
}

export async function fetchWikiSummary(wikiTitle: string): Promise<WikiSummary | null> {
  const cacheKey = `wiki-v1:${wikiTitle}`;
  const cached = getCached<WikiSummary | 'none'>(cacheKey);
  if (cached) return cached === 'none' ? null : cached;

  try {
    const encoded = encodeURIComponent(wikiTitle.replace(/ /g, '_'));
    const res = await fetch(`https://fr.wikipedia.org/api/rest_v1/page/summary/${encoded}`);
    if (!res.ok) {
      setCached(cacheKey, 'none', 60 * 24);
      return null;
    }
    const data = await res.json();
    const summary: WikiSummary = {
      title: data.title || wikiTitle,
      extract: data.extract || '',
      thumbnail: data.thumbnail?.source,
      url: data.content_urls?.desktop?.page || `https://fr.wikipedia.org/wiki/${encoded}`,
    };
    setCached(cacheKey, summary, 60 * 24 * 3);
    return summary;
  } catch {
    return null;
  }
}
