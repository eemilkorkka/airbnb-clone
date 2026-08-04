"use client";

import { 
    Card, 
    CardHeader, 
    CardTitle, 
    CardContent 
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";

interface NavCardProps {
    href: string;
    title: string;
    text?: string;
    children?: React.ReactNode;
    textClassName?: string;
}

export const NavCard = ({ href, title, text, children, textClassName }: NavCardProps) => {
    const params = useParams();
    const pathname = usePathname();

    const routePrefix = `/hosting/listings/editor/${params.id}/details`;
    const isActive = pathname === routePrefix + href;

    return (
        <Link href={routePrefix + href}>
            <Card className={cn("ring-0 gap-0 shadow-lg", isActive && "border-2 border-zinc-500")}>
                <CardHeader className="px-6">
                    <CardTitle className="text-lg">{title}</CardTitle>
                </CardHeader>
                <CardContent className="px-6">
                    {text && <p className={cn("text-muted-foreground text-base", textClassName)}>{text}</p>}
                    {children}
                </CardContent>
            </Card>
        </Link>
    );
}