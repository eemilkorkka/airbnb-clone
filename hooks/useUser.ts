import { API_URL } from "@/constants/general";
import { createClient } from "@/lib/supabase/browser-client";
import { User } from "@/types/User";
import { useQuery } from "@tanstack/react-query";

const supabase = createClient();

export const useUser = () => {
    return useQuery<User | null>({
        queryKey: ["authenticated-user"],
        queryFn: async () => {
            const { data, error } = await supabase.auth.getClaims();

            if (!data?.claims || error) return null;

            const res = await fetch(`${API_URL}/users/${data.claims.email}`);
            if (!res.ok) throw new Error("Failed to fetch user");

            return res.json();
        },
    });
}