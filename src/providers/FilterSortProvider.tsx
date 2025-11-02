"use client";
import { DEFAULT_GENRES_LANGUAGE, DEFAULT_SORT_BY } from "@/constant/global";
import { IFilterSortContext } from "@/types/props/filterProps";
import React, { createContext, useContext, useState } from "react";

const FilterSortContext = createContext<IFilterSortContext | undefined>(
  undefined
);

/**
 * Provider component to manage filter and sort state
 */
export const FilterSortProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [selectedGenres, setSelectedGenres] = useState<number[]>([]);
  const [language, setLanguage] = useState<string>(DEFAULT_GENRES_LANGUAGE);
  const [sortBy, setSortBy] = useState<string>(DEFAULT_SORT_BY);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const resetFilters = () => {
    setSelectedGenres([]);
    setLanguage(DEFAULT_GENRES_LANGUAGE);
    setSortBy(DEFAULT_SORT_BY);
    setSearchTerm("");
  };

  return (
    <FilterSortContext.Provider
      value={{
        selectedGenres,
        setSelectedGenres,
        language,
        setLanguage,
        sortBy,
        setSortBy,
        searchTerm,
        setSearchTerm,
        resetFilters
      }}
    >
      {children}
    </FilterSortContext.Provider>
  );
};

/**
 * Custom hook to access filter and sort context
 */
export const useFilterSortContext = () => {
  const ctx = useContext(FilterSortContext);
  if (!ctx) throw new Error("Something went wrong with FilterSortProvider");
  return ctx;
};

export default FilterSortContext;
