"use client";
import { useMovies } from "@/customHooks/useMovies";
import { useFilterSortContext } from "@/providers/FilterSortProvider";
import {
  Box,
  CircularProgress,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import { useEffect } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import Filters from "../Filter/Filters";
import SearchBar from "../Filter/SearchBar";
import SortSelect from "../Filter/SortSelect";
import MovieCard from "./MovieCard";
import { DEFAULT_SORT_BY } from "@/constant/global";

/**
 * MovieContent component to display movie list with filters and sorting
 */
const MovieContent: React.FC = () => {
  const { selectedGenres, language, sortBy, searchTerm, resetFilters } =
    useFilterSortContext();

  const { movieList, fetchNextPage, hasNextPage, refetch, isLoading } =
    useMovies({
      searchTerm,
      selectedGenres,
      sortBy,
      language,
    });

  /**
   * useEffect to refetch movies when filters or sorting change
   * */
  useEffect(() => {
    refetch();
  }, [selectedGenres, sortBy, language]);

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 3 }}>
      <Box mb={6}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Movie Explorer
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Discover and explore thousands of movies. Filter by genres, sort by
          popularity, rating and more.
        </Typography>
      </Box>

      <Box
        display="flex"
        flexWrap="wrap"
        alignItems="center"
        gap={2}
        mb={3}
        sx={{ width: "100%" }}
      >
        <Grid
          container
          spacing={2}
          sx={{ width: "100%", alignItems: "center" }}
        >
          <Grid size={{ xs: 12, sm: 3 }}>
            <SearchBar />
          </Grid>
          <Grid size={{ xs: 12, sm: 5 }}>
            <Filters />
          </Grid>
          <Grid size={{ xs: 12, sm: 2 }}>
            <SortSelect />
          </Grid>
          <Grid
            size={{ xs: 12, sm: 2 }}
            sx={{ textAlign: { xs: "center", sm: "left" } }}
          >
            {(selectedGenres.length > 0 ||
              language !== "en" ||
              sortBy !== DEFAULT_SORT_BY ||
              searchTerm != "") && (
              <Typography
                variant="body2"
                color="primary"
                sx={{ cursor: "pointer", textDecoration: "underline" }}
                onClick={resetFilters}
              >
                Clear Filters
              </Typography>
            )}
          </Grid>
        </Grid>
        {/* <SearchBar />
        <Filters />
        <SortSelect /> */}
        {/* {(selectedGenres.length > 0 ||
          language !== "en" ||
          sortBy !== DEFAULT_SORT_BY ||
          searchTerm != "") && (
          <Typography
            variant="body2"
            color="primary"
            sx={{ cursor: "pointer", textDecoration: "underline" }}
            onClick={resetFilters}
          >
            Clear Filters
          </Typography>
        )} */}
      </Box>

      {isLoading ? (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          height="60vh"
        >
          <CircularProgress color="error" />
        </Box>
      ) : /**
       * Conditional rendering based on searchTerm presence
       * If searchTerm exists, render movie list without infinite scroll
       * Else, render movie list with infinite scroll
       */
      searchTerm ? (
        <Grid container spacing={3}>
          {movieList.map((movie) => (
            <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={movie.id}>
              <MovieCard movie={movie} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <InfiniteScroll
          dataLength={movieList.length}
          next={fetchNextPage}
          hasMore={!!hasNextPage}
          loader={
            <Box display="flex" justifyContent="center" py={3}>
              <CircularProgress color="error" size={28} />
            </Box>
          }
        >
          <Grid container spacing={3}>
            {movieList.map((movie) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={movie.id}>
                <MovieCard movie={movie} />
              </Grid>
            ))}
          </Grid>
        </InfiniteScroll>
      )}
    </Container>
  );
};
export default MovieContent;
