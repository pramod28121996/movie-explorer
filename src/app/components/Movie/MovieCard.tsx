"use client";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Box,
  Chip,
} from "@mui/material";
import { Movie } from "@/types/model/movie";
import NoMovieImage from "../../assets/images/no-movie-image.jpg";
import { useRouter } from "next/navigation";

/**
 * MovieCard component to display individual movie details
 */
const MovieCard: React.FC<{ movie: Movie }> = ({ movie }) => {
  const router = useRouter();
  /**
   * @var poster - URL of the movie poster image or placeholder if not available
   * @image NoMovieImage is used when movie.poster_path is null
   */
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : NoMovieImage.src;

  return (
    <Card
      sx={{ height: "100%", display: "flex", flexDirection: "column" }}
      onClick={() => router.push(`/movie-details/${movie.id}`)}
    >
      <CardMedia
        component="img"
        image={poster}
        alt={movie.title}
        sx={{ height: 350, objectFit: "cover" }}
      />
      <CardContent>
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="self-start"
          mb={1}
        >
          <Box>
            <Typography
              variant="h6"
              sx={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "-webkit-box",
                WebkitLineClamp: 1,
                WebkitBoxOrient: "vertical",
              }}
              title={movie.title}
            >
              {movie.title}
            </Typography>

            {movie.release_date && (
              <Typography variant="caption" color="text.secondary">
                {new Date(movie.release_date).toLocaleDateString(undefined, {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </Typography>
            )}
          </Box>
          <Chip label={`⭐ ${movie.vote_average.toFixed(1)}`} size="small" />
        </Box>
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            height: 55,
            overflow: "hidden",
            display: "-webkit-box",
            WebkitLineClamp: 3,
            WebkitBoxOrient: "vertical",
            textOverflow: "ellipsis",
          }}
        >
          {movie.overview}
        </Typography>
      </CardContent>
    </Card>
  );
};
export default MovieCard;
