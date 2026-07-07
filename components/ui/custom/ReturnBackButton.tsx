import Link from "next/link";
import { Button } from "../button";
import { ArrowLeft } from "lucide-react";

type Variant = "link" | "default" | "outline" | "secondary" | "ghost" | "destructive" | null | undefined;

interface ReturnBackButtonProps {
    href: string;
    variant?: Variant;
}

export const ReturnBackButton = ({ href, variant }: ReturnBackButtonProps) => {
    return (
        <Link href={href}>
            <Button variant={variant ? variant : "secondary"} className="rounded-full size-10">
                <ArrowLeft className="size-5" />
            </Button>
        </Link>
    );
}