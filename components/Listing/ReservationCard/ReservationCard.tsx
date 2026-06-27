"use client";

import { useSearchParams } from "next/navigation";
import { Button } from "../../ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "../../ui/card";
import { ReservationDatesPicker } from "./ReservationDatesPicker";
import { isWeekend } from "date-fns";
import { countryCodes, countryToCurrency } from "@/constants/regions";
import { Listing } from "@/types/Listing";
import { cn, getCurrencySymbol } from "@/lib/utils";
import { GuestsPopover } from "./GuestsPopover";

export const ReservationCard = ({ listing }: { listing: Listing }) => {
    const searchParams = useSearchParams();
    const checkInValue = searchParams.get("check-in");
    const checkOutValue = searchParams.get("check-out");

    const checkInDate = new Date(checkInValue ?? "");
    const checkOutDate = new Date(checkOutValue ?? "");
    const numberOfNights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));

    const countryCode = countryCodes[listing.location?.country ?? ""];
    const currency = countryToCurrency[countryCode as keyof typeof countryToCurrency];

    const getTotalPrice = (): string => {
        let totalPrice = 0;
        const currentDate = new Date(checkInDate);

        for (let i = 0; i < numberOfNights; i++) {
            currentDate.setDate(checkInDate.getDate() + i);

            if (isWeekend(currentDate)) {
                totalPrice += listing.priceWeekend;
            } else {
                totalPrice += listing.priceWeekday;
            }
        }

        const symbol = getCurrencySymbol(currency);

        return `${symbol}${totalPrice}`;
    }

    return (
        <Card className="sticky top-50 px-2 gap-0">
            <CardHeader className={cn("text-xl font-semibold mb-4", checkInValue && checkOutValue && "underline")}>
                {!checkInValue && !checkOutValue ? "Add dates for prices" : `${getTotalPrice()} total`}
            </CardHeader>
            <CardContent>
                <div className="border border-foreground rounded-lg">
                    <ReservationDatesPicker numberOfNights={numberOfNights} />
                    <GuestsPopover maxGuestCount={listing.guests} />
                </div>
            </CardContent>
            <CardFooter className="bg-transparent border-none">
                <Button className="bg-airbnb rounded-full py-5 w-full">Check availability</Button>
            </CardFooter>
        </Card>
    );
}