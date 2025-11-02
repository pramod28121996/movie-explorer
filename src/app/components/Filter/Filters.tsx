"use client";
import { GenresState, LanguagesState } from "@/types/states/filter";
import {
  Box,
  Chip,
  FormControl,
  InputLabel,
  MenuItem,
  OutlinedInput,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useFilterSortContext } from "@/providers/FilterSortProvider";

/**
 * Filter component for selecting genres and language
 */
const Filter: React.FC = () => {
  const { selectedGenres, setSelectedGenres, language, setLanguage } =
    useFilterSortContext();

  const [genres, setGenres] = useState<GenresState[]>([]);
  const [languages, setLanguages] = useState<LanguagesState[]>([]);

  /**
   * Fetch genres and languages from API endpoints
   */
  useEffect(() => {
    fetch("/api/genres")
      .then((res) => res.json())
      .then(setGenres)
      .catch(() => setLanguages([]));
    fetch("/api/languages")
      .then((res) => res.json())
      .then(setLanguages)
      .catch(() => setLanguages([]));
  }, []);

  const handleGenreChange = (
    event: SelectChangeEvent<typeof selectedGenres>
  ) => {
    const value = event.target.value as unknown as number[];
    setSelectedGenres(value);
  };

  return (
    <Box display="flex" gap={2} flexWrap="wrap">
      <FormControl size="small" sx={{ minWidth: 260 }}>
        <InputLabel id="genres-label">Genres</InputLabel>
        <Select
          labelId="genres-label"
          multiple
          value={selectedGenres}
          onChange={(e) => handleGenreChange(e as any)}
          input={<OutlinedInput label="Genres" />}
          renderValue={(selected) => (
            <Box sx={{ display: "flex", gap: 0.5, flexWrap: "wrap" }}>
              {(selected as number[]).map((id) => (
                <Chip
                  key={id}
                  label={genres.find((g) => g.id === id)?.name ?? id}
                  size="small"
                />
              ))}
            </Box>
          )}
        >
          {genres.map((g) => (
            <MenuItem key={g.id} value={g.id}>
              {g.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <FormControl size="small" sx={{ minWidth: 180 }}>
        <InputLabel id="language-label">Language</InputLabel>
        <Select
          labelId="language-label"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          label="Language"
        >
          {languages.map((l: any) => (
            <MenuItem key={l.iso_639_1 + l.name} value={l.iso_639_1}>
              {l.english_name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};
export default Filter;
