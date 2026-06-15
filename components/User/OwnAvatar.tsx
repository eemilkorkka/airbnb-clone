"use client";

import { Avatar } from "../User/Avatar";
import { AvatarSizes } from "@/components/ui/avatar";
import { useUser } from "@/hooks/useUser";

interface OwnAvatarProps {
    size?: AvatarSizes;
}

export const OwnAvatar = ({ size = "lg" }: OwnAvatarProps) => {
    const { data } = useUser();
    if (!data) return null;

    return <Avatar href="/users/profile" user={data} size={size} />;
}