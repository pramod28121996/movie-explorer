export const TMDB_BASE_URL = "https://api.themoviedb.org/3";
/**
 * API_TOKEN - TMDB API Bearer Token
 * Fetched from environment variable NEXT_PUBLIC_TMDB_KEY
 * If not found, a default token is used.
 */
export const API_TOKEN = process.env.NEXT_PUBLIC_TMDB_KEY || "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlYjJkNWYyODFlMzlhZTIzZGU3NWRhNDBkZTk5YTgxYSIsIm5iZiI6MTc2MTk3MjkwOC45NTUwMDAyLCJzdWIiOiI2OTA1OTJhY2ZmZDlkNjMxMTVkZDdkMjgiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.vRwEbI2Gj66782W9AxxA5Y8QVg5swUGdnLAP_V11XxQ";

export const TMDB_ENDPOINTS = {
    DISCOVER_MOVIES: `${TMDB_BASE_URL}/discover/movie`,
    GENRES: `${TMDB_BASE_URL}/genre/movie/list`,
    LANGUAGES: `${TMDB_BASE_URL}/configuration/languages`
};
