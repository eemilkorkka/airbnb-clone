"use client";

import { useRouter } from "next/navigation";
import { BottomNavigation } from "./BottomNavigation"

export const BottomNavigationClient = ({ url }: { url: string }) => {
    const router = useRouter();

    const handleNext = () => {
        router.push(url, { transitionTypes: ["nav-forward"] });
    }

    return <BottomNavigation onNext={handleNext} />;
}