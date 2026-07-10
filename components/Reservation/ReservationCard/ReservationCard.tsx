"use client";

import { useSearchParams } from "next/navigation";
import { ReservationDatesPicker } from "./ReservationDatesPicker";
import { Listing } from "@/types/Listing";
import { cn } from "@/lib/utils";
import { GuestsPopover } from "./GuestsPopover";
import { useState } from "react";
import { useListingReservationContext } from "@/context/ListingReservationContext";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { useInView } from "react-intersection-observer";
import { createPortal } from "react-dom";
import { ReservationButton } from "../ReservationButton";

export const ReservationCard = ({ listing }: { listing: Listing }) => {
    const [reservationPopoverOpen, setReservationPopoverOpen] = useState(false);
    const { currency, listingPrice } = useListingReservationContext();
    const searchParams = useSearchParams();

    const { ref, inView } = useInView();

    const checkInValue = searchParams.get("check-in");
    const checkOutValue = searchParams.get("check-out");

    const headerText = !checkInValue && !checkOutValue || checkInValue === checkOutValue ? "Add dates for prices" : `${currency}${listingPrice} total`;

    return (
        <>
            <Card ref={ref} className="sticky top-50 px-2 gap-0 shadow-lg">
                <CardHeader className={cn("text-xl font-semibold mb-4", checkInValue && checkOutValue && "underline")}>
                    {headerText}
                </CardHeader>
                <CardContent>
                    <div className="border border-foreground rounded-lg">
                        <ReservationDatesPicker
                            open={reservationPopoverOpen}
                            onOpenChange={setReservationPopoverOpen}
                        />
                        <GuestsPopover maxGuestCount={listing.guests} />
                    </div>
                </CardContent>
                <CardFooter className="bg-transparent border-none">
                    <ReservationButton onClick={() => setReservationPopoverOpen(true)} className="w-full" />
                </CardFooter>
            </Card >
            {!inView &&
                typeof document !== "undefined" &&
                document.getElementById("sticky-listing-header") &&
                createPortal(
                    <div className="flex items-center gap-4 flex-shrink-0">
                        <p className={cn("text-nowrap font-semibold", checkInValue && checkOutValue && checkInValue !== checkOutValue && "underline")}>
                            {headerText}
                        </p>
                        <ReservationButton onClick={() => setReservationPopoverOpen(true)} />
                    </div>,
                    document.getElementById("sticky-listing-header") as HTMLElement
                )}
        </>
    );
}