import type { CatalogTitle } from '~/types/management'
import { expect, test } from 'bun:test'
import { logflixTitleUrl } from './logflix'

const ids = (title: Partial<CatalogTitle>) => logflixTitleUrl({ mediaType: 'tv', ...title })

test('links by TMDB id first, with the media type', () => {
  expect(ids({ mediaType: 'movie', tmdbId: 603, imdbId: 'tt0133093' })).toBe('https://logflix.eu/tmdb/movie/603')
  expect(ids({ tmdbId: 1396, tvdbId: 81189 })).toBe('https://logflix.eu/tmdb/tv/1396')
})

test('falls back to the IMDb id, then the TVDB id', () => {
  expect(ids({ imdbId: 'tt0903747', tvdbId: 81189 })).toBe('https://logflix.eu/imdb/tt0903747')
  expect(ids({ tvdbId: 81189 })).toBe('https://logflix.eu/tvdb/tv/81189')
})

test('skips a TMDB id that is unknown or that TMDB has no entry for', () => {
  expect(ids({ tmdbId: 0, tvdbId: 81189 })).toBe('https://logflix.eu/tvdb/tv/81189')
  expect(ids({ tmdbId: 1396, metadata: null, imdbId: 'tt0903747' })).toBe('https://logflix.eu/imdb/tt0903747')
  expect(ids({ tmdbId: 1396, metadata: null })).toBeNull()
})

test('adds the prefix some peers leave out of the IMDb id', () => {
  expect(ids({ imdbId: '0903747' })).toBe('https://logflix.eu/imdb/tt0903747')
})

test('has no link for a title without a usable id', () => {
  expect(ids({})).toBeNull()
  expect(ids({ mediaType: 'movie', tvdbId: 81189 })).toBeNull()
})
