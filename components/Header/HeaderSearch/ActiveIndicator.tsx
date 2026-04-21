import { useEffect, useRef } from "react";

export const ActiveIndicator = ({ activeTab }: { activeTab: HTMLDivElement | null }) => {

    const activeIndicatorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (activeTab && activeIndicatorRef.current) {
            const { offsetLeft, offsetWidth } = activeTab;
            activeIndicatorRef.current.style.transform = `translateX(${offsetLeft}px)`;
            activeIndicatorRef.current.style.width = `${offsetWidth}px`;
        } else if (activeIndicatorRef.current) {
            activeIndicatorRef.current.style.transform = `translateX(0px)`;
            activeIndicatorRef.current.style.width = `0px`;
        }
    }, [activeTab]);

    return (
        <div ref={activeIndicatorRef} className="bg-white z-10 absolute h-full rounded-full transition-all duration-300 ease-in-out"></div>
    );
}