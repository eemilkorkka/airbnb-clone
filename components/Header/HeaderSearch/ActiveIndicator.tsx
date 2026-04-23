import { useEffect, useRef } from "react";

export const ActiveIndicator = ({ activeTab }: { activeTab: HTMLDivElement | null }) => {

    const activeIndicatorRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const indicator = activeIndicatorRef.current;

        if (!indicator) {
            return;
        }

        const updateIndicator = () => {
            if (!activeTab) {
                indicator.style.transform = "translateX(0px)";
                indicator.style.width = "0px";
                return;
            }

            const { offsetLeft, offsetWidth } = activeTab;
            indicator.style.transform = `translateX(${offsetLeft}px)`;
            indicator.style.width = `${offsetWidth}px`;
        }

        updateIndicator();

        if (!activeTab) {
            return;
        }

        const observer = new ResizeObserver(updateIndicator);
        observer.observe(activeTab);

        return () => observer.disconnect();
    }, [activeTab]);

    return (
        <div
            ref={activeIndicatorRef}
            className="bg-white z-10 absolute h-full rounded-full will-change-[transform,width] transition-[transform,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        ></div>
    );
}