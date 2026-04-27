"use client";

import { useAuth } from "@/context/AuthContext";
import { ProfileCard } from "./ProfileCard";

export const OwnProfileCard = () => {
    const { user } = useAuth();
    return <ProfileCard user={user} />;
}