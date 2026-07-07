"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { countryCodes, countryToCurrency } from "@/constants/regions";
import { getCurrencySymbol } from "@/lib/utils";
import { BookingConfirmationDTO } from "@/types/Listing";
import Image from "next/image";
import { useParams, useSearchParams } from "next/navigation";
import { Spinner } from "../../ui/spinner";
import { ErrorAlert } from "../../ui/custom/ErrorAlert";
import { getListingPrice, getNumberOfNights } from "@/lib/listing";
import { useMutation } from "@tanstack/react-query";
import { reserveListing } from "@/api/reservations";
import { toastError, toastSuccess } from "@/lib/toast";
import { createClient } from "@/lib/supabase/browser-client";
import { ConfirmReservationMutation } from "@/types/Reservation";

const supabase = createClient();

export const ConfirmReservation = ({ confirmationDetails }: { confirmationDetails: BookingConfirmationDTO }) => {
    const params = useParams();
    const searchParams = useSearchParams();

    const checkIn = searchParams.get("check-in") as string;
    const checkOut = searchParams.get("check-out") as string;
    const adultsNumber = parseInt(searchParams.get("adults") as string) || 1;
    const childrenNumber = parseInt(searchParams.get("children") as string) || 0;
    const infantsNumber = parseInt(searchParams.get("infants") as string) || 0;

    const checkInDate = new Date(searchParams.get("check-in") as string);
    const checkOutDate = new Date(searchParams.get("check-out") as string);
    const numberOfNights = getNumberOfNights(checkInDate, checkOutDate);

    const countryCode = countryCodes[confirmationDetails?.country ?? ""];
    const currency = countryToCurrency[countryCode as keyof typeof countryToCurrency];
    const currencySymbol = getCurrencySymbol(currency);
    const listingPrice = getListingPrice(checkInDate, numberOfNights, confirmationDetails?.priceWeekday ?? 0, confirmationDetails?.priceWeekend ?? 0);

    const { mutate, error, isPending } = useMutation({
        mutationFn: ({ listingId, formData, bearerToken }: ConfirmReservationMutation) =>
            reserveListing(listingId, formData, bearerToken),
        onSuccess: () => {
            toastSuccess("Success!");
        }
    });

    const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        const claimsData = await supabase.auth.getClaims();

        if (!claimsData?.data?.claims) {
            toastError("Unathorized.");
            return;
        }

        const { data: { session } } = await supabase.auth.getSession();
        const bearerToken = session?.access_token ?? "";

        mutate({ listingId: params.id as string, formData, bearerToken });
    }

    const confirmReservationButton = (
        <Button disabled={isPending} type="submit" className="w-full py-5">
            {isPending ? <Spinner /> : "Confirm reservation"}
        </Button>
    );

    return (
        <form onSubmit={handleSubmit}>
            <Card className="max-w-md mx-auto gap-0 p-0 border-none justify-between ring-0 md:border-1 md:ring-1 md:p-6">
                <CardHeader className="flex gap-4 p-0">
                    <div className="relative h-28 w-28">
                        <Image
                            src={confirmationDetails?.coverPhotoUrl || ""}
                            alt="Listing cover photo"
                            fill
                            className="w-full object-cover rounded-lg"
                        />
                    </div>
                    <div>
                        <h3 className="text-lg font-semibold">{confirmationDetails?.title}</h3>
                        <div className="text-base text-muted-foreground">
                            {confirmationDetails?.country}, {confirmationDetails?.city}
                        </div>
                        <div className="test-base text-muted-foreground">
                            {confirmationDetails?.address}
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="mt-2 p-0 pb-20 md:pb-0">
                    <div className="divide-y">
                        <div className="py-4 space-y-1">
                            <div className="text-base font-semibold">Dates</div>
                            <div>{checkIn} - {checkOut}</div>
                        </div>
                        <div className="py-4 space-y-1">
                            <div className="text-base font-semibold">Guests</div>
                            {adultsNumber !== 0 && <div>{adultsNumber} adult{adultsNumber !== 1 ? 's' : ''}</div>}
                            {childrenNumber !== 0 && <div>{childrenNumber} child{childrenNumber !== 1 ? 'ren' : ''}</div>}
                            {infantsNumber !== 0 && <div>{infantsNumber} infant{infantsNumber !== 1 ? 's' : ''}</div>}
                        </div>
                        <div className="py-4 space-y-2">
                            <div className="text-base font-medium">Price details</div>
                            <div>{numberOfNights} nights</div>
                            <div className="flex justify-between">
                                <span>Weekday price</span>
                                <span className="text-foreground">{currencySymbol}{confirmationDetails?.priceWeekday?.toFixed(2)} / night</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Weekend price</span>
                                <span className="text-foreground">{currencySymbol}{confirmationDetails?.priceWeekend?.toFixed(2)} / night</span>
                            </div>
                        </div>
                        <div className="py-4 flex justify-between text-sm font-medium">
                            <span>Total</span>
                            <span>{getCurrencySymbol(currency)}{listingPrice.toFixed(2)}</span>
                        </div>
                    </div>
                    {error && (
                        <ErrorAlert error={error.message} />
                    )}
                </CardContent>
                <CardFooter className="hidden md:inline bg-transparent border-none p-0 pb-6 pt-4">
                    {confirmReservationButton}
                </CardFooter>
            </Card>
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-background border-t md:hidden">
                {confirmReservationButton}
            </div>
            <input type="hidden" name="check-in" value={checkIn} />
            <input type="hidden" name="check-out" value={checkOut} />
            <input type="hidden" name="adults" value={adultsNumber} />
            <input type="hidden" name="children" value={childrenNumber} />
            <input type="hidden" name="infants" value={infantsNumber} />
        </form>
    );
}