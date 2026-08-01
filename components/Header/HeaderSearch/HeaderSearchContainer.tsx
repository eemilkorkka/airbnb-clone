"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, usePathname } from "next/navigation";
import { HeaderSearch } from "./HeaderSearch";
import { cn } from "@/lib/utils";

export type TabId = "first" | "second" | "third" | null;

export const HeaderSearchContainer = () => {
    const [activeTabId, setActiveTabId] = useState<TabId>(null);
    const [activeTabEl, setActiveTabEl] = useState<HTMLDivElement | null>(null);
    const [hoveredOption, setHoveredOption] = useState<TabId>(null);
    const params = useParams();
    const pathname = usePathname();

    const isListingPage = pathname === `/rooms/${params.id}`;
    const isSearchPage = pathname.startsWith("/search");
    const [isMinimized, setIsMinimized] = useState(isListingPage || isSearchPage);

    const activeTabIdRef = useRef<TabId>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const firstRef = useRef<HTMLDivElement>(null);
    const secondRef = useRef<HTMLDivElement>(null);
    const thirdRef = useRef<HTMLDivElement>(null);

    const refMap: Record<NonNullable<TabId>, React.RefObject<HTMLDivElement | null>> = {
        first: firstRef,
        second: secondRef,
        third: thirdRef,
    }

    const handleOptionClick = (id: TabId) => {
        activeTabIdRef.current = id;
        setActiveTabId(id);
        setActiveTabEl(id ? (refMap[id].current ?? null) : null);
        setIsMinimized(false);
    }

    const handleOptionHover = (id: TabId) => {
        setHoveredOption(id);
    }

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (containerRef.current?.contains(event.target as Node)) return;

            activeTabIdRef.current = null;
            setActiveTabId(null);
            setActiveTabEl(null);
            setIsMinimized(isListingPage || isSearchPage || window.scrollY > 0);
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [isListingPage, isSearchPage]);

    useEffect(() => {
        const handleScroll = () => {
            if (isListingPage || isSearchPage) return;
            setIsMinimized(window.scrollY > 0 && !activeTabIdRef.current);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isListingPage, isSearchPage]);

    if (pathname !== "/" && !isSearchPage && !isListingPage) return null;

    return (
        <div
            ref={containerRef}
            className={cn("hidden lg:flex w-full items-center rounded-full border relative transition-all duration-400 ease-in-out",
                isMinimized ? "min-w-[400px] max-w-[450px] hover:shadow-lg" : "max-w-3xl",
                activeTabId ? "bg-neutral-200" : "shadow-md")}
        >
            <HeaderSearch
                key={pathname}
                firstRef={firstRef}
                secondRef={secondRef}
                thirdRef={thirdRef}
                activeTabId={activeTabId}
                activeTabEl={activeTabEl}
                isMinimized={isMinimized}
                onSearchOptionClick={(id) => handleOptionClick(id)}
                onSearchOptionHover={(id) => handleOptionHover(id)}
                hoveredOption={hoveredOption}
            />
        </div>
    );
}