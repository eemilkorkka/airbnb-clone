"use client";

import { getQueryClient } from "@/lib/getQueryClient";
import { QueryClientProvider } from "@tanstack/react-query";

export const Providers = ({ children }: { children: React.ReactNode }) => {
    const queryClient = getQueryClient();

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
            {children}
        </QueryClientProvider>
    );
}   