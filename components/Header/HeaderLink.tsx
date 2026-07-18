"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

export const HeaderLink = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
    const pathname = usePathname();
    const isHostingPage = pathname.includes("hosting");

    return (
        <Link href={isHostingPage ? "/" : isLoggedIn ? "/hosting" : "/login"} className="hidden xl:inline-flex">
            <Button variant="ghost" className="p-4 py-5 rounded-full">{isHostingPage ? "Switch to traveling" : isLoggedIn ? "Start hosting" : "Become a host"}</Button>
        </Link>
    );
}