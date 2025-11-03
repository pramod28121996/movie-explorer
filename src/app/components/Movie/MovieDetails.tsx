"use client";
import { Box, Chip, Grid, Link, Typography } from "@mui/material";

interface MovieDetailsContentProps {
  data: any;
}

/**
 * MovieDetails component to display detailed information about a movie
 */
const MovieDetails: React.FC<MovieDetailsContentProps> = ({ data }) => {
  const poster = data.poster_path
    ? `https://image.tmdb.org/t/p/w500${data.poster_path}`
    : "/no-image.jpg";

  const director = data.credits?.crew?.find((c: any) => c.job === "Director");
  const cast = data.credits?.cast ?? [];
  const videos = data.videos?.results ?? [];
  const trailer = videos.find(
    (v: any) => v.type === "Trailer" && v.site === "YouTube"
  );
  return (
    <>
      <Grid container spacing={4}>
        <Grid size={{ xs: 12, md: 4 }}>
          <Box sx={{ width: "100%", borderRadius: 1, overflow: "hidden" }}>
            <img
              src={poster}
              alt={data.title}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          </Box>
          <Box mt={2} display="flex" flexWrap="wrap" gap={1}>
            {data.genres?.map((g: any) => (
              <Chip key={g.id} label={g.name} size="small" />
            ))}
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 8 }}>
          <Typography variant="h4" component="h1" gutterBottom>
            {data.title}{" "}
            {data.release_date
              ? `(${new Date(data.release_date).getFullYear()})`
              : ""}
          </Typography>
          {data.tagline && (
            <Typography variant="subtitle1" color="text.secondary" gutterBottom>
              {data.tagline}
            </Typography>
          )}

          <Box
            display="flex"
            gap={2}
            alignItems="center"
            flexWrap="wrap"
            mb={2}
          >
            <Typography variant="body2" color="text.secondary">
              {data.release_date
                ? new Date(data.release_date).toLocaleDateString()
                : "—"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • {data.runtime ? `${data.runtime} min` : "—"}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              • ⭐ {Number(data.vote_average).toFixed(1)} ({data.vote_count})
            </Typography>
            {director && (
              <Typography variant="body2" color="text.secondary">
                • Director: {director.name}
              </Typography>
            )}
          </Box>

          <Typography variant="h6">Overview</Typography>
          <Typography paragraph color="text.secondary">
            {data.overview}
          </Typography>

          {cast.length > 0 && (
            <>
              <Typography variant="h6" gutterBottom>
                Top Cast
              </Typography>
              <Grid container spacing={1} mb={2}>
                {cast.map((c: any) => (
                  <Grid
                    key={c.cast_id || c.credit_id}
                    size={{ xs: 6, sm: 4, md: 3 }}
                  >
                    <Box>
                      <Typography variant="subtitle2">{c.name}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        as {c.character}
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </>
          )}

          {trailer && (
            <Box mb={2}>
              <Typography variant="h6" gutterBottom>
                Trailer
              </Typography>
              <Box sx={{ position: "relative", pt: "56.25%" }}>
                <iframe
                  src={`https://www.youtube.com/embed/${trailer.key}`}
                  title="Trailer"
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                  }}
                  frameBorder="0"
                  allowFullScreen
                />
              </Box>
            </Box>
          )}         
        </Grid>
      </Grid>

      {/* Similar / Recommendations */}
      {data.recommendations?.results?.length > 0 && (
        <Box mt={6}>
          <Typography variant="h5" gutterBottom>
            Recommendations
          </Typography>
          <Grid container spacing={2}>
            {data.recommendations.results.slice(0, 8).map((m: any) => (
              <Grid key={m.id} size={{ xs: 6, sm: 4, md: 3 }}>
                <Link href={`/movie-details/${m.id}`}>
                  <Box sx={{ textDecoration: "none", cursor: "pointer" }}>
                    <img
                      src={
                        m.poster_path
                          ? `https://image.tmdb.org/t/p/w300${m.poster_path}`
                          : "/no-image.jpg"
                      }
                      alt={m.title}
                      style={{ width: "100%", borderRadius: 4 }}
                    />
                    <Typography variant="caption" display="block">
                      {m.title}
                    </Typography>
                  </Box>
                </Link>
              </Grid>
            ))}
          </Grid>
        </Box>
      )}
    </>
  );
};
export default MovieDetails;
