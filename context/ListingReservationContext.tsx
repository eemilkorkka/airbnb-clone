"use client";

import { countryCodes, countryToCurrency } from "@/constants/regions";
import { getListingPrice, getNumberOfNights } from "@/lib/listing";
import { getCurrencySymbol } from "@/lib/utils";
import { Listing } from "@/types/Listing";
import { format, isValid, parse } from "date-fns";
import { createParser, useQueryState } from "nuqs";
import { createContext, useContext } from "react";
import { DateRange } from "react-day-picker";

export const parseAsDate = createParser({
    parse(value: string) {
        const parsed = parse(value, "yyyy/MM/dd", new Date());
        return isValid(parsed) ? parsed : null;
    },
    serialize(date: Date) {
        return format(date, "yyyy/MM/dd");
    },
});

type ListingReservationContextType = {
    checkInDate: Date | null;
    setCheckInDate: (date: Date | null) => void;
    checkOutDate: Date | null;
    setCheckOutDate: (date: Date | null) => void;
    dateRange: DateRange | undefined;
    setDateRange: (range: DateRange | undefined) => void;
    numberOfNights: number;
    listingPrice: number;
    currency: string;
    listing: Listing;
    bookedDates: { checkIn: Date; checkOut: Date }[];
}

export const ListingReservationContext = createContext<ListingReservationContextType | null>(null);

export const useListingReservationContext = () => {
    const context = useContext(ListingReservationContext);

    if (!context) {
        throw new Error("useListingReservationContext must be used within a ListingReservationProvider");
    }

    return context;
}

interface ListingReservationProviderProps {
    children: React.ReactNode;
    bookedDates: { checkIn: Date; checkOut: Date }[];
    listing: Listing;
}

export const ListingReservationProvider = ({ children, bookedDates, listing}: ListingReservationProviderProps) => {
    const [checkInDate, setCheckInDate] = useQueryState("check-in", parseAsDate);
    const [checkOutDate, setCheckOutDate] = useQueryState("check-out", parseAsDate);

    const setDateRange = (range: DateRange | undefined) => {
        setCheckInDate(range?.from ?? null);
        setCheckOutDate(range?.to ?? null);
    }

    const dateRange: DateRange | undefined =
        checkInDate || checkOutDate
            ? { from: checkInDate ?? undefined, to: checkOutDate ?? undefined }
            : undefined;

    const numberOfNights = getNumberOfNights(checkInDate, checkOutDate);
    const listingPrice = getListingPrice(new Date(checkInDate ?? ""), numberOfNights, listing.priceWeekday, listing.priceWeekend);
    const countryCode = countryCodes[listing.location?.country ?? ""];
    const currency = getCurrencySymbol(countryToCurrency[countryCode as keyof typeof countryToCurrency]);
    
    return (
        <ListingReservationContext.Provider value={{
            checkInDate,
            checkOutDate,
            dateRange,
            setCheckInDate,
            setCheckOutDate,
            setDateRange,
            numberOfNights,
            listingPrice,
            currency,
            bookedDates,
            listing
        }}>
            {children}
        </ListingReservationContext.Provider>
    );
}