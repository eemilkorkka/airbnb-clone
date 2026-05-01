"use client";

import { useUser } from "@/hooks/useUser";
import { ProfileCard } from "./ProfileCard";

export const OwnProfileCard = () => {
    const { data: user } = useUser();
    return <ProfileCard user={user} />;
}