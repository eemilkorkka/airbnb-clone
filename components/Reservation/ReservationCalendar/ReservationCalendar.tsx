"use client";

import { useListingReservationContext } from "@/context/ListingReservationContext";
import { DateRangePicker } from "./DateRangePicker";
import { ReservationDetails } from "../ReservationDetails";

export const ReservationCalendar = () => {
    const {
        dateRange,
        setDateRange,
        bookedDates
    } = useListingReservationContext();

    return (
        <>
            <div>
                <ReservationDetails />
            </div>
            <DateRangePicker
                dateRange={dateRange}
                onDateRangeSelect={setDateRange}
                bookedDates={bookedDates}
                numberOfMonths={1}
                className="px-4 md:px-0"
            />
        </>
    );
}