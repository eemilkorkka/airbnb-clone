import Link from "next/link";
import { Search } from 'lucide-react';
import { HeaderSearchOption } from "./HeaderSearchOption";
import { cn } from "@/lib/utils";
import { ActiveIndicator } from "./ActiveIndicator";
import { HeaderSearchSeparator } from "./HeaderSearchSeparator";
import Image from "next/image";
import HouseIcon from "../../../public/house.avif";
import { createPortal } from "react-dom";
import { HeaderSearchPopover } from "./Popover/HeaderSearchPopover";
import { TabId } from "./HeaderSearchContainer";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";
import { DateRange } from "react-day-picker";
import { format } from "date-fns";

interface HeaderSearchProps {
    firstRef: React.RefObject<HTMLDivElement | null>;
    secondRef: React.RefObject<HTMLDivElement | null>;
    thirdRef: React.RefObject<HTMLDivElement | null>;
    activeTabId: TabId;
    onSearchOptionClick: (id: TabId) => void;
    onSearchOptionHover: (id: TabId) => void;
    activeTabEl: HTMLDivElement | null;
    isMinimized: boolean;
    hoveredOption: TabId;
}

export const HeaderSearch = ({
    firstRef,
    secondRef,
    thirdRef,
    activeTabId,
    onSearchOptionClick,
    onSearchOptionHover,
    activeTabEl,
    isMinimized,
    hoveredOption
}: HeaderSearchProps) => {
    const [destination, setDestination] = useState("");
    const [date, setDate] = useState<DateRange | undefined>({
        from: undefined,
        to: undefined,
    });
    const [guests, setGuests] = useState({
        adults: 0,
        children: 0,
        infants: 0,
    });

    const guestsCount = guests.adults + guests.children + guests.infants;

    const pathname = usePathname();
    const params = useParams();
    const isListingPage = pathname === `/rooms/${params.id}`;

    const shouldShowSeparator = (a: TabId, b: TabId) => {
        const relevantId = activeTabId ?? hoveredOption;
        return !relevantId || (relevantId !== a && relevantId !== b);
    }

    return (
        <>
            <HeaderSearchOption
                ref={firstRef}
                title={isMinimized ? "Anywhere" : "Where"}
                activeTabText={activeTabId ?? undefined}
                isMinimized={isMinimized}
                className={cn("flex-row-reverse items-center justify-center")}
                titleClassName={cn(isMinimized && "ml-10")}
                onClick={() => onSearchOptionClick("first")}
                onMouseEnter={() => onSearchOptionHover("first")}
                onMouseLeave={() => onSearchOptionHover(null)}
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
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className={cn("w-full bg-transparent focus:outline-none placeholder:text-muted-foreground text-sm", isMinimized && "hidden")}
                />
            </HeaderSearchOption>

            <HeaderSearchSeparator
                activeTab={activeTabEl}
                isMinimized={isMinimized}
                showSeparator={shouldShowSeparator("first", "second")}
            />

            <HeaderSearchOption
                ref={secondRef}
                title={isMinimized ? "Anytime" : "When"}
                placeholder={date && date.from && date.to ? `${format(date.from, "PP")} - ${format(date.to, "PP")}` : "Add dates"}
                activeTabText={activeTabId ?? undefined}
                isMinimized={isMinimized}
                titleClassName={isMinimized ? "text-center" : ""}
                placeholderClassName={date?.from && date?.to ? "text-foreground" : ""}
                onClick={() => onSearchOptionClick("second")}
                onMouseEnter={() => onSearchOptionHover("second")}
                onMouseLeave={() => onSearchOptionHover(null)}
            />

            <HeaderSearchSeparator
                activeTab={activeTabEl}
                isMinimized={isMinimized}
                showSeparator={shouldShowSeparator("second", "third")}
            />

            <HeaderSearchOption
                ref={thirdRef}
                title={isMinimized ? "Add guests" : "Who"}
                placeholder={guestsCount > 0 ? `${guestsCount} guest${guestsCount > 1 ? "s" : ""}` : "Add guests"}
                placeholderClassName={guestsCount > 0 ? "text-foreground" : ""}
                activeTabText={activeTabId ?? undefined}
                isMinimized={isMinimized}
                onClick={() => onSearchOptionClick("third")}
                onMouseEnter={() => onSearchOptionHover("third")}
                onMouseLeave={() => onSearchOptionHover(null)}
            >
                <Link href="/" className={cn(
                    "flex gap-2 items-center text-white absolute right-2 top-1/2 -translate-y-1/2",
                    "rounded-full bg-rose-600 hover:bg-rose-500",
                    "overflow-hidden transition-all duration-500 ease-in-out",
                    isMinimized ? "p-1.5" : "p-3 max-w-40",
                    activeTabId && "bg-airbnb"
                )}>
                    <Search className={cn(isMinimized ? "size-4" : "size-5")} />
                    <span className={cn("font-semibold", (isMinimized || !activeTabId) && "hidden")}>
                        Search
                    </span>
                </Link>
            </HeaderSearchOption>

            {activeTabEl && <ActiveIndicator activeTab={activeTabEl} />}

            {activeTabId &&
                (window.scrollY > 0 || isListingPage) &&
                createPortal(
                    <div className="fixed inset-0 bg-black/20 z-20" />,
                    document.body
                )
            }

            <HeaderSearchPopover
                activeTab={activeTabEl}
                tabId={activeTabId}
                destination={destination}
                setDestination={setDestination}
                date={date}
                setDate={setDate}
                setGuests={setGuests}
                guests={guests}
            />
        </>
    );
};