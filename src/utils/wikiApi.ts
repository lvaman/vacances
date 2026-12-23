// Charge paresseusement les vignettes & résumés depuis Wikipedia FR, avec fallback EN automatique.
import { getCached, setCached } from './cache';

export interface WikiSummary {
  title: string;
  extract: string;
  thumbnail?: string;
  url: string;
}

async function queryWiki(
  lang: 'fr' | 'en' | 'cs' | 'de',
  wikiTitle: string
): Promise<WikiSummary | null> {
  try {
    const encoded = encodeURIComponent(wikiTitle.replace(/ /g, '_'));
    const res = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encoded}`);
    if (!res.ok) return null;
    const data = await res.json();
    return {
      title: data.title || wikiTitle,
      extract: data.extract || '',
      thumbnail: data.thumbnail?.source,
      url: data.content_urls?.desktop?.page || `https://${lang}.wikipedia.org/wiki/${encoded}`,
    };
  } catch {
    return null;
  }
}

export async function fetchWikiSummary(wikiTitle: string): Promise<WikiSummary | null> {
  const cacheKey = `wiki-v4:${wikiTitle}`;
  const cached = getCached<WikiSummary | 'none'>(cacheKey);
  if (cached) return cached === 'none' ? null : cached;

  const fr = await queryWiki('fr', wikiTitle);
  if (fr?.thumbnail) {
    setCached(cacheKey, fr, 60 * 24 * 3);
    return fr;
  }

  // Fallback to EN Wikipedia (fixes dishes/places like Štrukli, Kapustnica, etc.)
  const en = await queryWiki('en', wikiTitle);
  if (en?.thumbnail) {
    setCached(cacheKey, en, 60 * 24 * 3);
    return en;
  }

  // Fallback to DE Wikipedia (fixes Austrian/German products like Almdudler, Frittatensuppe, etc.)
  const de = await queryWiki('de', wikiTitle);
  if (de?.thumbnail) {
    setCached(cacheKey, de, 60 * 24 * 3);
    return de;
  }

  // Fallback to CS Wikipedia (fixes Czech iconic products like Pribináček)
  const cs = await queryWiki('cs', wikiTitle);
  if (cs?.thumbnail) {
    setCached(cacheKey, cs, 60 * 24 * 3);
    return cs;
  }

  const best = fr || en || de || cs;
  if (best) {
    setCached(cacheKey, best, 60 * 24 * 3);
    return best;
  }

  setCached(cacheKey, 'none', 60 * 24);
  return null;
}
