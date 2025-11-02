export interface Movie {
    id: number;
    title: string;
    overview: string;
    poster_path: string | null;
    backdrop_path: string | null;
    vote_average: number;
    vote_count: number;
    popularity: number;
    release_date?: string;
}

export interface IUseMoviesParams {
    searchTerm?: string;
    selectedGenres?: number[];
    sortBy?: string;
    language?: string;
}