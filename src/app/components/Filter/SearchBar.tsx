"use client";
import { TextField } from "@mui/material";
import { useFilterSortContext } from "@/providers/FilterSortProvider";
import React, { useEffect, useRef, useState } from "react";
import { DEBOUNCE_DELAY_MS } from "@/constant/global";

/**
 * SearchBar component for searching movies by title
 */
const SearchBar: React.FC = () => {
  const { searchTerm, setSearchTerm } = useFilterSortContext();
  const [localValue, setLocalValue] = useState<string>(searchTerm);
  const debounceMs = DEBOUNCE_DELAY_MS;
  const timerRef = useRef<number | null>(null);

  /**
   * useEffect to synchronize localValue with searchTerm
   */
  useEffect(() => {
    setLocalValue(searchTerm);
  }, [searchTerm]);

  /**
   * useEffect to debounce updating searchTerm in context
   * @description This effect sets a timeout to update the searchTerm in the context
   * Set default delay from constants is 300 MS.
   */
  useEffect(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      if (localValue !== searchTerm) setSearchTerm(localValue);
    }, debounceMs) as unknown as number;

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [localValue, searchTerm, setSearchTerm]);  

  return (
    <TextField
      size="small"
      placeholder="Search movie by title"
      value={localValue}
      onChange={(e) => setLocalValue(e.target.value)}     
      fullWidth 
      // sx={{ minWidth: 280 }}
    />
  );
};
export default SearchBar;
