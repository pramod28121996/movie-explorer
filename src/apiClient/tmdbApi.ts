import { API_TOKEN, TMDB_BASE_URL } from '@/constant/api/tmbd';
import axios from 'axios';

/**
 * Axios instance configured for TMDB API
 * @returns {AxiosInstance} Configured Axios instance
 * 
*/
export const tmdbApiClient = axios.create({
    baseURL: TMDB_BASE_URL,
    headers: {
        Authorization: `Bearer ${API_TOKEN}`,
        Accept: 'application/json'
    }
});