"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
    { href: "/hosting", label: "Today" },
    { href: "/calendar-router", label: "Calendar" },
    { href: "/hosting/listings", label: "Listings", activePaths: ["/hosting/listings", "/hosting/listings/editor"] },
];

export const HostingNav = () => {
    const pathname = usePathname();
    const [hovered, setHovered] = useState(false);

    return (
        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-10 mt-2">
            {links.map((link) => {
                const isActive = link.activePaths && link.activePaths.some(p => pathname.startsWith(p)) || pathname === link.href;

                return (
                    <div
                        key={link.href}
                        className="relative hover:cursor-pointer"
                        onMouseEnter={() => setHovered(isActive && true)}
                        onMouseLeave={() => setHovered(isActive && false)}>
                        <Link
                            href={link.href}
                            className={cn("font-medium hover:text-primary", isActive ? "text-primary" : "text-muted-foreground")}
                        >
                            {link.label}
                        </Link>
                        {isActive && (
                            <div className={cn("absolute top-6 left-0 w-full h-px bg-black",
                                { "h-0.5": hovered }
                            )} />
                        )}
                    </div>
                );
            })}
        </div>
    );
}