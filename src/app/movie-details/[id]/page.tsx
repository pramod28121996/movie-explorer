"use client";

import MovieDetails from "@/app/components/Movie/MovieDetails";
import { Box, Button, Container } from "@mui/material";
import Link from "next/link";
import { TMDB_BASE_URL, API_TOKEN } from "@/constant/api/tmbd";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function MovieDetailsPage() {
  const pathname = usePathname(); // e.g. "/movie/21312313"
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const parts = pathname.split("/");
    const id = parts[parts.length - 1]; // Extract last part
    if (!id) return;

    const fetchMovieDetails = async (movieId: string) => {
      const url = `${TMDB_BASE_URL}/movie/${movieId}?append_to_response=credits,images,videos,similar,recommendations`;
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${API_TOKEN}` },
      });
      if (!res.ok) throw new Error("Failed to fetch movie details");
      const json = await res.json();
      setData(json);
    };

    fetchMovieDetails(id);
  }, [pathname]);

  if (!data) return <div>Loading...</div>;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box mb={2}>
        <Button component={Link} href="/" variant="outlined">
          ← Back
        </Button>
      </Box>
      <MovieDetails data={data} />
    </Container>
  );
}
