"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

interface HostingToggleProps {
    isLoggedIn: boolean;
    linkClassName?: string;
    className?: string;
}

export const HostingToggle = ({ isLoggedIn, linkClassName, className }: HostingToggleProps) => {
    const pathname = usePathname();
    const isHostingPage = pathname.includes("hosting");

    return (
        <Link href={isHostingPage ? "/" : isLoggedIn ? "/hosting" : "/login"} className={cn("hidden xl:inline-flex", linkClassName)}>
            <Button variant="ghost" className={cn("p-4 py-5 rounded-full", className)}>
                {isHostingPage ? "Switch to traveling" : isLoggedIn ? "Switch to hosting" : "Become a host"}
            </Button>
        </Link>
    );
}