import Link from "next/link";
import { Search } from 'lucide-react';
import { HeaderSearchOption } from "./HeaderSearchOption";
import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ActiveIndicator } from "./ActiveIndicator";
import { HeaderSearchSeparator } from "./HeaderSearchSeparator";
import Image from "next/image";
import HouseIcon from "../../../public/house.avif";
import { createPortal } from "react-dom";
import { useParams } from "next/navigation";

type TabId = "first" | "second" | "third" | null;

export const HeaderSearch = ({ pathname }: { pathname: string }) => {
    const [activeTabId, setActiveTabId] = useState<TabId>(null);
    const [activeTabEl, setActiveTabEl] = useState<HTMLDivElement | null>(null);
    const [hoveredOption, setHoveredOption] = useState<TabId>(null);

    const params = useParams();
    const isListingPage = pathname === `/rooms/${params.id}`;
    const [isMinimized, setIsMinimized] = useState(isListingPage);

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
            setIsMinimized(isListingPage || window.scrollY > 0);
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, [isListingPage]);

    useEffect(() => {
        const handleScroll = () => {
            if (isListingPage) return;
            setIsMinimized(window.scrollY > 0 && !activeTabIdRef.current);
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [isListingPage]);

    if (pathname !== "/" && !isListingPage) return null;

    const sep1Visible = activeTabId
        ? activeTabId !== "first" && activeTabId !== "second"
        : true;

    const sep2Visible = activeTabId
        ? activeTabId !== "third" && activeTabId !== "second"
        : true;

    return (
        <div
            ref={containerRef}
            className={cn(
                "hidden lg:flex w-full items-center rounded-full border relative transition-all duration-400 ease-in-out",
                isMinimized ? "max-w-[400px]" : "max-w-3xl",
                activeTabId ? "bg-neutral-200" : "shadow-md",
            )}
        >
            <HeaderSearchOption
                ref={firstRef}
                title={isMinimized ? "Anywhere" : "Where"}
                activeTabText={activeTabId ?? undefined}
                isMinimized={isMinimized}
                className={cn("flex-row-reverse items-center justify-center")}
                titleClassName={cn(isMinimized && "ml-10")}
                onClick={() => handleOptionClick("first")}
                onHover={() => handleOptionHover("first")}
            >
                <Image
                    src={HouseIcon}
                    width={50}
                    height={50}
                    alt="house"
                    className={cn("absolute left-1 top-1/2 -translate-y-1/2", isMinimized ? "inline" : "hidden")}
                />
                <input
                    type="text"
                    placeholder="Search destinations"
                    className={cn("w-full bg-transparent focus:outline-none placeholder:text-muted-foreground", isMinimized && "hidden")}
                />
            </HeaderSearchOption>

            {hoveredOption !== "first" && hoveredOption !== "second" && (
                <HeaderSearchSeparator
                    activeTab={activeTabEl}
                    isMinimized={isMinimized}
                    showSeparator={sep1Visible}
                />
            )}

            <HeaderSearchOption
                ref={secondRef}
                title={isMinimized ? "Anytime" : "When"}
                placeholder="Add dates"
                activeTabText={activeTabId ?? undefined}
                isMinimized={isMinimized}
                titleClassName={isMinimized ? "text-center" : ""}
                onClick={() => handleOptionClick("second")}
                onHover={() => handleOptionHover("second")}
            />

            {hoveredOption !== "third" && hoveredOption !== "second" && (
                <HeaderSearchSeparator
                    activeTab={activeTabEl}
                    isMinimized={isMinimized}
                    showSeparator={sep2Visible}
                />
            )}

            <HeaderSearchOption
                ref={thirdRef}
                title={isMinimized ? "Add guests" : "Who"}
                placeholder="Add guests"
                activeTabText={activeTabId ?? undefined}
                isMinimized={isMinimized}
                onClick={() => handleOptionClick("third")}
                onHover={() => handleOptionHover("third")}
            >
                <Link href="/" className={cn(
                    "flex gap-2 items-center text-white absolute right-2 top-1/2 -translate-y-1/2",
                    "rounded-full bg-rose-600 hover:bg-rose-500",
                    "overflow-hidden transition-all duration-500 ease-in-out",
                    isMinimized ? "p-1.5 max-w-11" : "p-3 max-w-40",
                    activeTabId && "bg-airbnb"
                )}>
                    <Search className={cn(isMinimized ? "size-4" : "size-5")} />
                    <span className={cn("font-semibold", (isMinimized || !activeTabId) && "hidden")}>
                        Search
                    </span>
                </Link>
            </HeaderSearchOption>

            {activeTabEl && <ActiveIndicator activeTab={activeTabEl} />}

            {activeTabId && (
                <div className="w-full h-full absolute top-19">
                    {window.scrollY > 0 || isListingPage && createPortal(
                        <div className="fixed inset-0 bg-black/20 z-20" />,
                        document.body
                    )}
                </div>
            )}
        </div>
    );
};