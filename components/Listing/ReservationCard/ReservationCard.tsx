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
import { createReservation } from "@/app/actions/listing/createReservation";
import { useState } from "react";
import { toastError, toastSuccess } from "@/lib/toast";
import { useListingReservationContext } from "@/context/ListingReservationContext";
import { useUser } from "@/hooks/useUser";
import { useRouter } from "next/navigation";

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

    const handleButtonClick = async () => {
        if (!user && checkInValue && checkOutValue) {
            router.push("/login");
            return;
        }

        if (!checkInValue || !checkOutValue) {
            setReservationPopoverOpen(true);
        } else {
            const formData = new FormData();

            formData.append("listingId", listing.id);
            formData.append("check-in", checkInValue);
            formData.append("check-out", checkOutValue);
            formData.append("adults", adults.toString());
            formData.append("children", children.toString());
            formData.append("infants", infants.toString());

            const result = await createReservation(formData);

            if (!result.success) {
                toastError(result.error || "Failed to create reservationsss.");
            } else {
                toastSuccess("Success!");
            }
        }
    }

    return (
        <Card className="sticky top-50 px-2 gap-0">
            <form>
                <CardHeader className={cn("text-xl font-semibold mb-4", checkInValue && checkOutValue && "underline")}>
                    {!checkInValue && !checkOutValue ? "Add dates for prices" : `${getTotalPrice()} total`}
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
                <input type="hidden" name="guests" value={adults + children + infants} />
                <input type="hidden" name="adults" value={adults} />
                <input type="hidden" name="children" value={children} />
                <input type="hidden" name="infants" value={infants} />
            </form>
        </Card>
    );
}