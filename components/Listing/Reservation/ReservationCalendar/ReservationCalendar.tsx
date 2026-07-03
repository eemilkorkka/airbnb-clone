"use client";

import { useListingReservationContext } from "@/context/ListingReservationContext";
import { DateRangePicker } from "./DateRangePicker";
import { format } from "date-fns/format";

export const ReservationCalendar = () => {
    const { 
        dateRange, 
        setDateRange, 
        numberOfNights, 
        bookedDates 
    } = useListingReservationContext();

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
            <DateRangePicker
                dateRange={dateRange}
                onDateRangeSelect={setDateRange}
                bookedDates={bookedDates}
                numberOfMonths={1}
            />
        </>
    );
}