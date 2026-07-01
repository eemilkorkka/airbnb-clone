"use client";

import { useSearchParams } from "next/navigation";
import { ReservationDatesPicker } from "./ReservationDatesPicker";
import { countryCodes, countryToCurrency } from "@/constants/regions";
import { Listing } from "@/types/Listing";
import { cn, getCurrencySymbol } from "@/lib/utils";
import { GuestsPopover } from "./GuestsPopover";
import { useState } from "react";
import { useListingReservationContext } from "@/context/ListingReservationContext";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";
import { getListingPrice } from "@/lib/listing";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const ReservationCard = ({ listing }: { listing: Listing }) => {
    const [reservationPopoverOpen, setReservationPopoverOpen] = useState(false);
    const { numberOfNights } = useListingReservationContext();
    const { data: user } = useUser();
    const router = useRouter();
    const searchParams = useSearchParams();

    const checkInValue = searchParams.get("check-in");
    const checkOutValue = searchParams.get("check-out");
    const adults = parseInt(searchParams.get("adults") as string) || 1;
    const children = parseInt(searchParams.get("children") as string) || 0;
    const infants = parseInt(searchParams.get("infants") as string) || 0;

    const checkInDate = new Date(checkInValue ?? "");

    const countryCode = countryCodes[listing.location?.country ?? ""];
    const currency = countryToCurrency[countryCode as keyof typeof countryToCurrency];
    const listingPrice = getListingPrice(checkInDate, numberOfNights, listing.priceWeekday, listing.priceWeekend);

    const handleButtonClick = async () => {
        if (!user && checkInValue && checkOutValue) {
            router.push("/login");
            return;
        }

        if (!checkInValue || !checkOutValue) {
            setReservationPopoverOpen(true);
        } else {
            router.push(`/book/stays/${listing.id}?check-in=${checkInValue}&check-out=${checkOutValue}&adults=${adults}&children=${children}&infants=${infants}`);
        }
    }

    return (
        <Card className="sticky top-50 px-2 gap-0">
            <CardHeader className={cn("text-xl font-semibold mb-4", checkInValue && checkOutValue && "underline")}>
                {!checkInValue && !checkOutValue ? "Add dates for prices" : `${getCurrencySymbol(currency)}${listingPrice} total`}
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
                <Button className="bg-airbnb rounded-full py-5 w-full" onClick={handleButtonClick}>
                    {checkInValue && checkOutValue ? "Reserve" : "Check availability"}
                </Button>
            </CardFooter>
        </Card >
    );
}