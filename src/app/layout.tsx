"use client";
import ErrorBoundary from "@/errorBoundary/ErrorBoundary";
import { ReactQueryClientProvider } from "@/providers/ReactQueryClientProvider";
import muiTheme from "@/theme/appTheme";
import { Container, CssBaseline, ThemeProvider } from "@mui/material";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <ReactQueryClientProvider>
          <ThemeProvider theme={muiTheme}>
            <CssBaseline />
            <ErrorBoundary>
              <Container maxWidth="xl" sx={{ py: 4 }}>
                {children}
              </Container>
            </ErrorBoundary>
          </ThemeProvider>
        </ReactQueryClientProvider>
      </body>
    </html>
  );
}
