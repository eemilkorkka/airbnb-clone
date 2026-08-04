import { Search } from 'lucide-react';
import { HeaderSearchOption } from "./HeaderSearchOption";
import { cn, formatDateRange } from "@/lib/utils";
import { ActiveIndicator } from "./ActiveIndicator";
import { HeaderSearchSeparator } from "./HeaderSearchSeparator";
import Image from "next/image";
import HouseIcon from "../../../public/airbnb/house.avif";
import { createPortal } from "react-dom";
import { HeaderSearchPopover } from "./Popover/HeaderSearchPopover";
import { TabId } from "./HeaderSearchContainer";
import { useParams, usePathname, useRouter, useSearchParams } from "next/navigation";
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
    const pathname = usePathname();
    const params = useParams();
    const searchParams = useSearchParams();
    const router = useRouter();

    const destinationParam = decodeURIComponent(params.destination as string)?.split(",")[0];
    const checkInParam = searchParams.get("check-in");
    const checkOutParam = searchParams.get("check-out");
    const adultsNumber = parseInt(searchParams.get("adults") as string) || 0;
    const childrenNumber = parseInt(searchParams.get("children") as string) || 0;
    const infantsNumber = parseInt(searchParams.get("infants") as string) || 0;

    const checkIn = checkInParam ? new Date(checkInParam) : undefined;
    const checkOut = checkOutParam ? new Date(checkOutParam) : undefined;

    const [destination, setDestination] = useState(params.destination ? destinationParam : "");
    const [date, setDate] = useState<DateRange | undefined>({
        from: checkIn,
        to: checkOut
    });
    const [guests, setGuests] = useState({
        adults: adultsNumber,
        children: childrenNumber,
        infants: infantsNumber,
    });

    const guestsCount = guests.adults + guests.children + guests.infants;
    const guestsCountText = guestsCount > 0 ? `${guestsCount} guest${guestsCount > 1 ? "s" : ""}` : "Add guests";
    const isListingPage = pathname === `/rooms/${params.id}`;
    const isSearchPage = pathname.startsWith("/search");

    const shouldShowSeparator = (a: TabId, b: TabId) => {
        if (isMinimized) return true;

        const relevantId = activeTabId ?? hoveredOption;
        return !relevantId || (relevantId !== a && relevantId !== b);
    }


    const handleSearch = () => {
        if (destination && date?.from && date?.to) {
            const guestsQuery = `&adults=${guests.adults}&children=${guests.children}&infants=${guests.infants}`;
            const searchURL = `/search/${encodeURIComponent(destination)}?check-in=${date?.from && format(date?.from, "yyyy/MM/dd")}&check-out=${date?.to && format(date?.to, "yyyy/MM/dd")}${guestsCount > 0 && guestsQuery}`;
            router.push(searchURL);
        }
    }

    return (
        <>
            <HeaderSearchOption
                ref={firstRef}
                title={isMinimized && isSearchPage ? (params.destination ? `Homes in ${destinationParam}` : "Anywhere") : "Where"}
                activeTabText={activeTabId ?? undefined}
                isMinimized={isMinimized}
                titleClassName={isMinimized ? "mr-6" : ""}
                className={cn("flex-row-reverse items-center justify-center", params.destination && isMinimized && "grow-2")}
                onClick={() => onSearchOptionClick("first")}
                onMouseEnter={() => onSearchOptionHover("first")}
                onMouseLeave={() => onSearchOptionHover(null)}
            >
                <Image
                    src={HouseIcon}
                    width={50}
                    height={50}
                    alt="house"
                    className={cn("shrink-0", isMinimized ? "inline" : "hidden")}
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
                title={isMinimized && isSearchPage ? (checkIn && checkOut ? formatDateRange(checkIn, checkOut) : "Anytime") : "When"}
                placeholder={date && date.from && date.to ? formatDateRange(date.from, date.to) : "Add dates"}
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
                title={isMinimized && isSearchPage ? (guestsCount > 0 ? guestsCountText : "Add guests") : "Who"}
                placeholder={guestsCount > 0 ? guestsCountText : "Add guests"}
                placeholderClassName={guestsCount > 0 ? "text-foreground" : ""}
                activeTabText={activeTabId ?? undefined}
                isMinimized={isMinimized}
                className={cn(params.destination && isMinimized && "grow-2")}
                onClick={() => onSearchOptionClick("third")}
                onMouseEnter={() => onSearchOptionHover("third")}
                onMouseLeave={() => onSearchOptionHover(null)}
            >
                <button onClick={handleSearch} className={cn(
                    "flex gap-2 items-center justify-center text-white mx-auto hover:cursor-pointer",
                    "rounded-full bg-rose-600 hover:bg-rose-500",
                    "overflow-hidden transition-all duration-500 ease-in-out",
                    isMinimized ? "size-8 inline-flex" : "p-3 max-w-40 absolute right-2 top-1/2 -translate-y-1/2",
                    activeTabId && "bg-airbnb"
                )}>
                    <Search className={cn(isMinimized ? "size-4" : "size-5")} />
                    <span className={cn("font-semibold", (isMinimized || !activeTabId) && "hidden")}>
                        Search
                    </span>
                </button>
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