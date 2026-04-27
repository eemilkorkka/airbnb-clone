"use client";

import { useQuery } from "@tanstack/react-query";
import { Avatar } from "./User/Avatar";
import { API_URL } from "@/constants";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase/browser-client";

export const OwnAvatar = () => {
    const { user, setUser } = useAuth();
    const supabase = createClient();

    const { data } = useQuery({
        queryKey: ["authenticated-user"],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser();

            const response = await fetch(`${API_URL}/users/${user?.email}`);
            if (!response.ok) throw new Error("Failed to fetch user data");

            const userData = await response.json();
            setUser(userData);
            return userData;
        },
    });

    if (!user) return null;

    return <Avatar href="/users/profile" user={user} />;
}