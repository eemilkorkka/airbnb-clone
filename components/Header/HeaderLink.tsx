"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";

export const HeaderLink = ({ user }: { user: any }) => {
    const pathname = usePathname();
    const isHostingPage = pathname.includes("hosting");

    return (
        <Link href={isHostingPage ? "/" : user ? "/hosting" : "/login"}>
            <Button variant="ghost" className="p-4 py-5 rounded-full">{isHostingPage ? "Switch to traveling" : user ? "Start hosting" : "Become a host"}</Button>
        </Link>
    );
}