import { useEffect, useRef } from "react";
import { TabId } from "../HeaderSearchContainer";
import { Destinations } from "./Destinations";
import { Dates } from "./Dates";
import { DateRange } from "react-day-picker";
import { Guests as GuestsType } from "@/types/Guests";
import { Guests } from "./Guests";

interface Props {
    activeTab: HTMLDivElement | null;
    tabId: TabId;
    destination: string;
    setDestination: (destination: string) => void;
    date: DateRange | undefined;
    setDate: (date: DateRange | undefined) => void;
    setGuests: (guests: GuestsType) => void;
    guests: GuestsType;
}

export const HeaderSearchPopover = ({ 
    activeTab, 
    tabId, 
    destination, 
    setDestination, 
    date, 
    setDate, 
    setGuests, 
    guests 
}: Props) => {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const div = ref.current;

        if (!div) {
            return;
        }

        const updatePopover = () => {
            if (!activeTab || !activeTab.parentElement) {
                div.style.transform = "translateX(0px)";
                div.style.width = "0px";
                return;
            }

            const container = activeTab.parentElement;
            const containerWidth = container.offsetWidth;

            const widthPercent = tabId === "second" ? 100 : 50;
            const width = (containerWidth * widthPercent) / 100;

            const left = tabId === "third" ? containerWidth - width : 0; 

            div.style.transform = `translateX(${left}px)`;
            div.style.width = `${width}px`;
        };

        updatePopover();

        if (!activeTab) {
            return;
        }

        const observer = new ResizeObserver(updatePopover);
        observer.observe(activeTab);

        return () => observer.disconnect();
    }, [activeTab, tabId]);

    const renderContent = () => {
        if (tabId === "first") {
            return <Destinations destination={destination} onSuggestionSelect={setDestination} />;
        } else if (tabId === "second") {
            return <Dates dateRange={date} onDateRangeSelect={setDate}  />;
        } else if (tabId === "third") {
            return <Guests guests={guests} setGuests={setGuests} />;
        }
    }

    return activeTab && (
        <div ref={ref} className="absolute p-4 top-20 w-full left-0 h-fit bg-background shadow-lg ring-1 ring-border rounded-4xl will-change-[transform,width] transition-[transform,width] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
            {renderContent()}
        </div>
    );
}