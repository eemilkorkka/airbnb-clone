"use client";

import { Avatar } from "../User/Avatar";
import { createClient } from "@/lib/supabase/browser-client";
import { AvatarSizes } from "@/components/ui/avatar";
import { useUser } from "@/hooks/useUser";

interface OwnAvatarProps {
    size?: AvatarSizes;
}

const supabase = createClient();

export const OwnAvatar = ({ size = "lg" }: OwnAvatarProps) => {
    const { data } = useUser();
    if (!data) return null;

    return <Avatar href="/users/profile" user={data} size={size} />;
}