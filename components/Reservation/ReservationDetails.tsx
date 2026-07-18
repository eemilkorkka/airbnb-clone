"use client";

import { useListingReservationContext } from "@/context/ListingReservationContext";
import { format } from "date-fns/format";

export const ReservationDetails = () => {
    const { dateRange, numberOfNights } = useListingReservationContext();

    return (
        <div className="text-start">
            <h2 className="text-xl font-semibold">
                {dateRange?.from && dateRange?.to &&
                    dateRange.from !== dateRange.to
                    ? `${numberOfNights} nights`
                    : "Select dates"}
            </h2>
            <div className="text-muted-foreground">
                {dateRange?.from && dateRange?.to &&
                    dateRange.from !== dateRange.to
                    ? `${format(dateRange.from, "MMM dd")}, ${dateRange.from.getFullYear()} - ${format(dateRange.to, "MMM dd")}, ${dateRange.to.getFullYear()}`
                    : "Add your travel dates for exact pricing"}
            </div>
        </div>
    );
}