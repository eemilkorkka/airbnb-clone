"use client";

import { useListingReservationContext } from "@/context/ListingReservationContext";
import { DateRangePicker } from "../ui/custom/DateRangePicker";
import { useSearchParams } from "next/navigation";
import { format } from "date-fns/format";

export const ReservationCalendar = () => {
    const { dateRange, setDateRange } = useListingReservationContext();
    const searchParams = useSearchParams();
    const checkInValue = searchParams.get("check-in");
    const checkOutValue = searchParams.get("check-out");

    const checkInDate = new Date(checkInValue ?? "");
    const checkOutDate = new Date(checkOutValue ?? "");
    const numberOfNights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));

    return (
        <>
            <div>
                <h2 className="text-xl font-semibold">
                    {dateRange?.from && dateRange?.to
                        ? `${numberOfNights} nights`
                        : "Select dates"}
                </h2>
                <div className="text-muted-foreground">
                    {dateRange?.from && dateRange?.to
                        ? `${format(dateRange.from, "MMM dd")}, ${dateRange.from.getFullYear()} - ${format(dateRange.to, "MMM dd")}, ${dateRange.to.getFullYear()}`
                        : "Add your travel dates for exact pricing"}
                </div>
            </div>
            <DateRangePicker dateRange={dateRange} onDateRangeSelect={setDateRange} />
        </>
    );
}