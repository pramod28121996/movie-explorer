export type FilterProps = {
    selectedGenres: number[];
    setSelectedGenres: (ids: number[]) => void;
    language: string;
    setLanguage: (lang: string) => void;
};

export interface IFilterSortContext {
    selectedGenres: number[];
    setSelectedGenres: (ids: number[]) => void;
    language: string;
    setLanguage: (lang: string) => void;
    sortBy: string;
    setSortBy: (s: string) => void;
    searchTerm: string;
    setSearchTerm: (s: string) => void;
    resetFilters: () => void;
};