import Link from "next/link";
import { Button } from "../button";
import { ArrowLeft } from "lucide-react";

export const ReturnBackButton = ({ href }: { href: string }) => {
    return (
        <Link href={href}>
            <Button variant="secondary" className="rounded-full size-10">
                <ArrowLeft className="size-5" />
            </Button>
        </Link>
    );
}