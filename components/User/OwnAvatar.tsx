"use client";

import { useQuery } from "@tanstack/react-query";
import { Avatar } from "../User/Avatar";
import { API_URL } from "@/constants";
import { useAuth } from "@/context/AuthContext";
import { createClient } from "@/lib/supabase/browser-client";
import { AvatarSizes } from "@/components/ui/avatar";

interface OwnAvatarProps {
    size?: AvatarSizes;
}

export const OwnAvatar = ({ size = "lg" }: OwnAvatarProps) => {
    const { setUser } = useAuth();
    const supabase = createClient();

    const { data } = useQuery({
        queryKey: ["authenticated-user"],
        queryFn: async () => {
            const { data: { user } } = await supabase.auth.getUser();

            if (!user) {
                setUser(undefined);
                return null;
            }

            const response = await fetch(`${API_URL}/users/${user.email}`);
            if (!response.ok) throw new Error("Failed to fetch user data");

            const userData = await response.json();
            setUser(userData);
            return userData;
        },
    });

    if (!data) return null;

    return <Avatar href="/users/profile" user={data} size={size} />;
}