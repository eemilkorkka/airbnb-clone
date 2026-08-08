"use client";

import globe from "../../public/airbnb/globe.avif";
import home from "../../public/airbnb/house.avif";
import balloon from "../../public/airbnb/balloon.avif";
import bell from "../../public/airbnb/bell.avif";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useHeaderContext } from "@/context/HeaderContext";
import { useIsMounted } from "@/hooks/useIsMounted";

const CATEGORIES = [
    {
        id: 0,
        label: "All",
        image: globe
    },
    {
        id: 1,
        label: "Homes",
        image: home
    },
    {
        id: 2,
        label: "Experiences",
        image: balloon
    },
    {
        id: 3,
        label: "Services",
        image: bell
    }
];

// Not functional, purely for visual purposes.

export const Categories = () => {
    const activeItemRef = useRef<HTMLDivElement | null>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [underlinePos, setUnderLinePos] = useState({ left: 0, width: 0 });
    const isMounted = useIsMounted();
    const { isMinimized, isListingPage, pathname } = useHeaderContext();

    const show = isListingPage || pathname === "/";

    useEffect(() => {
        if (activeItemRef.current) {
            setUnderLinePos({ 
                left: activeItemRef.current.offsetLeft, 
                width: activeItemRef.current.offsetWidth 
            });
        }
    }, [activeIndex, isMinimized]);

    return show && (
        <div className={cn("hidden lg:flex absolute left-1/2 -translate-x-1/2 gap-6 -top-50 transition-position duration-300 ease-in-out",
            { "top-4": !isMinimized }   
        )}>
            {CATEGORIES.map((category) => (
                <div
                    ref={activeIndex === category.id ? activeItemRef : null}
                    key={category.id}
                    data-header-category="true"
                    className="flex items-center hover:cursor-pointer"
                    onClick={() => setActiveIndex(category.id)}
                >
                    <Image
                        src={category.image}
                        alt={category.label}
                        className="w-fit h-fit max-w-18 max-h-18 rounded-full"
                        loading="eager"
                    />
                    <p className={cn("font-semibold", category.id === activeIndex ? "text-primary" : "text-muted-foreground")}>
                        {category.label}
                    </p>
                </div>
            ))}
            {isMounted && (
                <div className="h-0.5 bg-primary absolute bottom-0 transition-all duration-300 ease-in-out" style={{ left: underlinePos.left, width: underlinePos.width }}></div>
            )}
        </div>
    );
}