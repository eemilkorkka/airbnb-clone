"use client";

import { useWindowSize } from "@uidotdev/usehooks";
import { DatesPickerDrawer } from "./DatesPickerDrawer";
import { useSearchParams } from "next/navigation";
import { useListingReservationContext } from "@/context/ListingReservationContext";
import { cn } from "@/lib/utils";
import { useIsMounted } from "@/hooks/useIsMounted";

export const MobileListingBottomBar = () => {
    const searchParams = useSearchParams();
    const { listingPrice, currency } = useListingReservationContext();
    const checkInValue = searchParams.get("check-in");
    const checkOutValue = searchParams.get("check-out");

    const { width } = useWindowSize();
    const mounted = useIsMounted();

    if (!mounted || width && width >= 768) {
        return null;
    }

    const headerText = !checkInValue && !checkOutValue || checkInValue === checkOutValue ? "Add dates for prices" : `${currency}${listingPrice} total`;

    return (
        <div className="fixed flex flex-col space-y-4 sm:space-y-0 sm:flex-row sm:items-center flex-col justify-between bottom-0 left-0 right-0 bg-white px-5 py-4 border-t z-50">
            <p className={cn("font-semibold", checkInValue && checkOutValue && checkInValue !== checkOutValue && "underline")}>{headerText}</p>
            <DatesPickerDrawer />
        </div>
    );
}