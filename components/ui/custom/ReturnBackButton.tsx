"use client";

import Link from "next/link";
import { Button } from "../button";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

type Variant = "link" | "default" | "outline" | "secondary" | "ghost" | "destructive" | null | undefined;

interface ReturnBackButtonProps {
    href?: string;
    variant?: Variant;
}

export const ReturnBackButton = ({ href, variant }: ReturnBackButtonProps) => {
    const router = useRouter();

    const button = (
        <Button variant={variant ? variant : "secondary"} className="rounded-full size-10" onClick={!href ? () => router.back() : undefined}>
            <ArrowLeft className="size-5" />
        </Button>
    );

    return href ? (
        <Link href={href}>
            {button}
        </Link>
    ) : (
        button
    );
}