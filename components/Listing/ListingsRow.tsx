"use client";

import { Carousel, CarouselContent, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { useIsMounted } from "@/hooks/useIsMounted";
import Link from "next/link";
import { createPortal } from "react-dom";
import { Button } from "../ui/button";
import { ArrowRight } from "lucide-react";

interface ListingsRowProps {
    children: React.ReactNode;
    title: string;
    href?: string;
}

export const ListingsRow = ({ children, title, href }: ListingsRowProps) => {
    const mounted = useIsMounted();

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <span className="text-xl font-semibold block">{title}</span>
                    <Link href={href ?? ""}>
                        <Button variant="secondary" size="icon" className="rounded-full">
                            <ArrowRight />
                        </Button>
                    </Link>
                </div>
                <div id="carousel-buttons" className="flex gap-2"></div>
            </div>
            <Carousel opts={{ slidesToScroll: 4, containScroll: "trimSnaps" }}>
                <CarouselContent className="flex">
                    {children}
                </CarouselContent>
                {mounted &&
                    document.getElementById("carousel-buttons")
                    && createPortal(
                        <>
                            <CarouselPrevious variant="secondary" className="relative left-0 right-0" />
                            <CarouselNext variant="secondary" className="relative left-0 right-0" />
                        </>,
                        document.getElementById("carousel-buttons") as HTMLElement
                    )}
            </Carousel>
        </div>
    );
}