import type { CatalogTitle } from '~/types/management'

const IMDB_TT_PREFIX = /^tt/i

// Logflix pages are addressed by slug, which jack doesn't know. These addresses
// redirect to the page from any of the external ids. TMDB comes first because its
// address carries the media type; TVDB is last because it numbers movies and shows
// separately, so an id alone can be ambiguous. Sonarr sends 0 for an id it doesn't know.
export function logflixTitleUrl(title: Pick<CatalogTitle, 'mediaType' | 'tmdbId' | 'imdbId' | 'tvdbId' | 'metadata'>): string | null {
  // Null metadata means TMDB has no entry for this id; another id may still find the title.
  if (title.tmdbId && title.metadata !== null)
    return `https://logflix.eu/tmdb/${title.mediaType}/${title.tmdbId}`
  // Not every peer sends the `tt` prefix, but Logflix requires it.
  if (title.imdbId)
    return `https://logflix.eu/imdb/tt${title.imdbId.replace(IMDB_TT_PREFIX, '')}`
  if (title.tvdbId)
    return `https://logflix.eu/tvdb/${title.tvdbId}`
  return null
}
