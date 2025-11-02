export const TMDB_BASE_URL = "https://api.themoviedb.org/3";
export const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_KEY;

export const TMDB_ENDPOINTS = {
    DISCOVER_MOVIES: `${TMDB_BASE_URL}/discover/movie`,
    GENRES: `${TMDB_BASE_URL}/genre/movie/list`,
    LANGUAGES: `${TMDB_BASE_URL}/configuration/languages`
};
