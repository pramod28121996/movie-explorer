"use client";
import { FormControl, InputLabel, Select, MenuItem } from "@mui/material";
import { useFilterSortContext } from "@/providers/FilterSortProvider";

/**
 * SortSelect component for selecting sort criteria 
*/
const SortSelect: React.FC = () => {
  const { sortBy, setSortBy } = useFilterSortContext();

  return (
    <FormControl size="small" sx={{ minWidth: 180 }}>
      <InputLabel id="sort-label">Sort by</InputLabel>
      <Select
        labelId="sort-label"
        value={sortBy}
        label="Sort by"
        onChange={(e) => setSortBy(e.target.value)}
      >
        <MenuItem value="popularity.desc">Popularity (desc)</MenuItem>
        <MenuItem value="original_title.asc">Title (A → Z)</MenuItem>
        <MenuItem value="original_title.desc">Title (Z → A)</MenuItem>
        <MenuItem value="vote_count.desc">Vote Count (desc)</MenuItem>
      </Select>
    </FormControl>
  );
};
export default SortSelect;
