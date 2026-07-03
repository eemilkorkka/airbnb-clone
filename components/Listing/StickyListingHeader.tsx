"use client";

import Link from "next/link";
import { useInView } from "react-intersection-observer";

export const StickyListingHeader = ({ children }: { children: React.ReactNode }) => {
    const { ref, inView } = useInView();

    return (
        <>
            <div ref={ref}>{children}</div>
            {!inView && (
                <header className="hidden md:inline fixed top-0 left-0 right-0 z-60 bg-white shadow-xs border-b w-full">
                    <div id="sticky-listing-header" className="max-w-6xl mx-auto flex items-center justify-between px-8 xl:px-0">
                        <div className="flex h-20 items-center gap-8">
                            <Link href="#photos-section">Photos</Link>
                            <Link href="#amenities-section">Amenities</Link>
                            <Link href="#location-section">Location</Link>
                        </div>
                    </div>
                </header>
            )}
        </>
    );
}