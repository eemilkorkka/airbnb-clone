"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

interface ProfileNavLinkProps {
    href: string;
    text: string;
    icon: React.ReactNode;
    activePaths: string[];
    className?: string;
}

export const ProfileNavLink = ({ href, text, icon, activePaths, className }: ProfileNavLinkProps) => {

    const pathname = usePathname();
    const router = useRouter();
    const isActive = activePaths.some(path => pathname.endsWith(path));

    return (
        <div className={cn("flex gap-6 font-semibold items-center px-4 py-3 hover:cursor-pointer rounded-xl hover:bg-neutral-100 transition-colors w-70",
            isActive && "bg-neutral-100",
            className
        )} onClick={() => router.push(href)}>
            {icon}
            {text}
        </div>
    );
}