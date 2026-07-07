"use client";

import { NuqsAdapter } from 'nuqs/adapters/next/app';
import { getQueryClient } from "@/lib/getQueryClient";
import { QueryClientProvider } from "@tanstack/react-query";

const queryClient = getQueryClient();

export const Providers = ({ children }: { children: React.ReactNode }) => {
  console.log(`
                🟥       
              🟥  🟥
            🟥      🟥
          🟥          🟥
          🟥          🟥
        🟥      🟥      🟥
        🟥    🟥  🟥    🟥
      🟥      🟥  🟥      🟥
      🟥        🟥        🟥
        🟥    🟥 🟥    🟥
          🟥🟥     🟥🟥
        
          
Airbnb Clone - Made by @eemilkorkka (https://github.com/eemilkorkka)
        `);

  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        {children}
      </NuqsAdapter>
    </QueryClientProvider>
  );
}   