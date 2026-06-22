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

export const HeaderSearch = ({ pathname }: { pathname: string }) => {
    const [activeTab, setActiveTab] = useState<HTMLDivElement | null>(null);
    const [hoveredOption, setHoveredOption] = useState<React.ForwardedRef<HTMLDivElement> | null>(null);
    const params = useParams();
    const isListingPage = pathname === `/rooms/${params.id}`;
    const [isMinimized, setIsMinimized] = useState(isListingPage);

    const activeTabRef = useRef<HTMLDivElement | null>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const firstRef = useRef<HTMLDivElement>(null);
    const secondRef = useRef<HTMLDivElement>(null);
    const thirdRef = useRef<HTMLDivElement>(null);

    const activeTabText = activeTab?.getElementsByTagName("p").item(0)?.textContent;

    const handleOptionClick = (tab: HTMLDivElement | null) => {
        activeTabRef.current = tab;
        setActiveTab(tab);
        setIsMinimized(false);
    }

    const handleOptionHover = (ref: React.ForwardedRef<HTMLDivElement>) => {
        setHoveredOption(ref);
    }

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (containerRef.current?.contains(event.target as Node)) return;

            activeTabRef.current = null;
            setActiveTab(null);
            setIsMinimized(isListingPage || window.scrollY > 0);
        }

        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            if (isListingPage) return;
            setIsMinimized(window.scrollY > 0 && !activeTabRef.current);
        }

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    if (pathname !== "/" && !isListingPage) return null;

    return (
        <div
            ref={containerRef}
            className={cn(
                "hidden lg:flex w-full items-center rounded-full border relative transition-all duration-400 ease-in-out",
                isMinimized ? "max-w-[400px]" : "max-w-3xl",
                activeTab ? "bg-neutral-200" : "shadow-md",
            )}
        >
            <HeaderSearchOption
                ref={firstRef}
                title={isMinimized ? "Anywhere" : "Where"}
                activeTabText={activeTabText}
                isMinimized={isMinimized}
                className={cn("flex-row-reverse items-center justify-center")}
                titleClassName={cn(isMinimized && "ml-10")}
                onClick={() => handleOptionClick(firstRef.current)}
                onHover={handleOptionHover}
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

            {hoveredOption !== firstRef && hoveredOption != secondRef && (
                <HeaderSearchSeparator
                    activeTab={activeTab}
                    isMinimized={isMinimized}
                    showSeparator={activeTab ? activeTab !== firstRef.current && activeTab !== secondRef.current : true}
                />
            )}

            <HeaderSearchOption
                ref={secondRef}
                title={isMinimized ? "Anytime" : "When"}
                placeholder="Add dates"
                activeTabText={activeTabText}
                isMinimized={isMinimized}
                titleClassName={isMinimized ? "text-center" : ""}
                onClick={() => handleOptionClick(secondRef.current)}
                onHover={handleOptionHover}
            />

            {hoveredOption !== thirdRef && hoveredOption != secondRef && (
                <HeaderSearchSeparator
                    activeTab={activeTab}
                    isMinimized={isMinimized}
                    showSeparator={activeTab ? activeTab !== thirdRef.current && activeTab !== secondRef.current : true}
                />
            )}

            <HeaderSearchOption
                ref={thirdRef}
                title={isMinimized ? "Add guests" : "Who"}
                placeholder="Add guests"
                activeTabText={activeTabText}
                isMinimized={isMinimized}
                onClick={() => handleOptionClick(thirdRef.current)}
                onHover={handleOptionHover}
            >
                <Link href="/" className={cn(
                    "flex gap-2 items-center text-white absolute right-2 top-1/2 -translate-y-1/2",
                    "rounded-full bg-rose-600 hover:bg-rose-500",
                    "overflow-hidden transition-all duration-500 ease-in-out",
                    isMinimized ? "p-1.5 max-w-11" : "p-3 max-w-40",
                    activeTab && "bg-airbnb"
                )}>
                    <Search className={cn(isMinimized ? "size-4" : "size-5")} />
                    <span className={cn("font-semibold", (isMinimized || !activeTab) && "hidden")}>
                        Search
                    </span>
                </Link>
            </HeaderSearchOption>

            {activeTab && <ActiveIndicator activeTab={activeTab} />}

            {activeTab && (
                <div className="w-full h-full absolute top-19">
                    {window.scrollY > 0 && createPortal(
                        <div className="fixed inset-0 bg-black/20 z-20" />,
                        document.body
                    )}
                </div>
            )}
        </div>
    );
}