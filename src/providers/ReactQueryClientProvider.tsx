"use client";

import { ReactQueryClientProviderProps } from "@/types/props/reactQuery";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
/**
 * Provider component to supply React Query client to the application
*/
export function ReactQueryClientProvider({
  children,
}: ReactQueryClientProviderProps) {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
