"use client";
import { FilterSortProvider } from "@/providers/FilterSortProvider";
import MovieContent from "./components/Movie/MovieContent";

export default function MoviesPage() {
  return (
    <FilterSortProvider>
      <MovieContent />
    </FilterSortProvider>
  );
}
