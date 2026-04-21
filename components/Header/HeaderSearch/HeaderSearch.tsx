"use client";

import Link from "next/link";
import { Search } from 'lucide-react';
import { HeaderSearchOption } from "./HeaderSearchOption";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ActiveIndicator } from "./ActiveIndicator";
import { HeaderSearchSeparator } from "./HeaderSearchSeparator";

export const HeaderSearch = () => {

    const [activeTab, setActiveTab] = useState<HTMLDivElement | null>(null);
    const [minimized, setMinimized] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const firstRef = useRef<HTMLDivElement>(null);
    const secondRef = useRef<HTMLDivElement>(null);
    const thirdRef = useRef<HTMLDivElement>(null);

    const activeTabText = activeTab?.getElementsByTagName("p").item(0)?.textContent;

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (containerRef.current?.contains(event.target as Node)) {
                return;
            }
            setActiveTab(null);
        }

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        }
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            const nextMinimized = window.scrollY > 0;
            setMinimized(nextMinimized);
        }

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            ref={containerRef}
            className={cn("flex w-full items-center rounded-full border relative transition-width duration-400 ease-in-out",
                activeTab && "bg-neutral-200",
                !activeTab && "shadow-md",
                minimized ? "max-w-[400px]" : "max-w-3xl",
            )}
        >
            <HeaderSearchOption
                ref={firstRef}
                title={minimized ? "Anywhere" : "Where"}
                activeTabText={activeTabText}
                minimized={minimized}
                onClick={() => setActiveTab(firstRef.current)}
            >
                <input type="text" placeholder="Search destinations" className="w-full bg-transparent focus:outline-none placeholder:text-muted-foreground" />
            </HeaderSearchOption>

            <HeaderSearchSeparator activeTab={activeTab} showSeparator={activeTab !== firstRef.current && activeTab !== secondRef.current} />

            <HeaderSearchOption
                ref={secondRef}
                title={minimized ? "Anytime" : "When"}
                placeholder="Add dates"
                activeTabText={activeTabText}
                minimized={minimized}
                onClick={() => setActiveTab(secondRef.current)}
            />

            <HeaderSearchSeparator activeTab={activeTab} showSeparator={activeTab !== thirdRef.current && activeTab !== secondRef.current} />

            <HeaderSearchOption
                ref={thirdRef}
                title={minimized ? "Add guests" : "Who"}
                placeholder="Add guests"
                activeTabText={activeTabText}
                minimized={minimized}
                onClick={() => setActiveTab(thirdRef.current)}
            >
                <Link href="/" className={cn("text-white absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-rose-600 hover:bg-rose-500 p-3.5",
                    minimized && "p-1.5 right-1.5"
                )}>
                    <Search className={minimized ? "size-4" : "size-5"} />
                </Link>
            </HeaderSearchOption>
            
            {activeTab && <ActiveIndicator activeTab={activeTab} />}
        </div>
    );
}