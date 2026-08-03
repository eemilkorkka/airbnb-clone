"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
    { href: "/hosting", label: "Today" },
    { href: "/calendar-router", label: "Calendar" },
    { href: "/hosting/listings", label: "Listings" },
];

export const HostingNav = () => {
    const pathname = usePathname();

    return (
        <div className="absolute left-1/2 transform -translate-x-1/2 flex items-center gap-10 mt-2">
            {links.map((link) => {
                const isActive = pathname === link.href;

                return (
                    <div key={link.href} className="relative">
                        <Link href={link.href} className={cn("font-medium", isActive ? "text-black" : "text-muted-foreground")}>
                            {link.label}
                        </Link>
                        {isActive && (
                            <div className="absolute top-6 left-0 w-full h-0.5 bg-black" />
                        )}
                    </div>
                );
            })}
        </div>
    );
}