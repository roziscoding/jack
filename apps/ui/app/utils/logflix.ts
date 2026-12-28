import type { CatalogTitle } from '~/types/management'

const IMDB_TT_PREFIX = /^tt/i

// Logflix pages are addressed by slug, which jack doesn't know. These addresses
// redirect to the page from an external id. TMDB comes first because its ids carry the
// media type; TVDB is last because it numbers movies and shows separately, so an id
// alone can be ambiguous.
export function logflixTitleUrl(title: Pick<CatalogTitle, 'mediaType' | 'tmdbId' | 'imdbId' | 'tvdbId'>): string | null {
  if (title.tmdbId != null)
    return `https://logflix.eu/tmdb/${title.mediaType}/${title.tmdbId}`
  // Not every peer sends the `tt` prefix, but Logflix requires it.
  if (title.imdbId)
    return `https://logflix.eu/imdb/tt${title.imdbId.replace(IMDB_TT_PREFIX, '')}`
  if (title.tvdbId != null)
    return `https://logflix.eu/tvdb/${title.tvdbId}`
  return null
}
