"use client";

import { DEFAULT_GENRES_LANGUAGE, DEFAULT_SORT_BY } from "@/constant/global";
import { IUseMoviesParams } from "@/types/model/movie";
import { useInfiniteQuery } from "@tanstack/react-query";

/**
 * Custom hook to fetch movies with infinite scrolling and client-side search filtering
 * @param {IUseMoviesParams} params - Parameters for filtering and sorting movies
 * @returns {object} - Returns the query object along with filtered movie list and hasNextPage flag
 */

export const useMovies = (params: IUseMoviesParams = {}) => {
    const {
        searchTerm = "",
        selectedGenres = [],
        sortBy = DEFAULT_SORT_BY,
        language = DEFAULT_GENRES_LANGUAGE,
    } = params;

    
    /**
     * @var queryKey - Unique key for react-query caching based on selectedGenres, sortBy, and language     
     * @note Do NOT include searchTerm in the query key — we want to avoid refetching, while the user types. 
     * Search will be applied client-side to the already fetched data.
    */
    const queryKey = ["movies", { selectedGenres, sortBy, language }];

    const filters = {
        query: searchTerm,
        with_genres: selectedGenres.join(","),
        sort_by: sortBy,
        language,
    };

    const query = useInfiniteQuery({
        queryKey,
        queryFn: async ({ pageParam = 1 }) => {
            const params: Record<string, any> = {};
            if (filters.with_genres) params.with_genres = filters.with_genres;
            if (filters.sort_by) params.sort_by = filters.sort_by;
            if (filters.language) params.language = filters.language;

            /**
             * Fetch movies from the API with pagination and applied filters
            */
            const response = await fetch(`/api/movies?page=${pageParam}&${new URLSearchParams(params).toString()}`);
            const data = await response.json();
            return data;
        },
        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.total_pages) return lastPage.page + 1;
            return undefined;
        },
        initialPageParam: 1,
    });

    const allMovies = query.data?.pages.flatMap((page) => page.results) ?? [];

    /**
     * Apply client-side search filtering if searchTerm (filters.query) exists
    */
    const filteredMovies = filters.query
        ? allMovies.filter((movie) =>
            movie.title?.toLowerCase().includes(filters.query.toLowerCase())
        )
        : allMovies;
    
    /**
     * Prefer using the API's total_results to determine whether there are 
     * more items to fetch. This avoids relying solely on total_pages or 
     * other server-side pagination flags.
    */
    const totalResultsFromApi = query.data?.pages?.[0]?.total_results ?? 0;
    const hasNextPage = totalResultsFromApi > allMovies.length;

    return {
        ...query,
        hasNextPage,
        movieList: filteredMovies,
    };
};
