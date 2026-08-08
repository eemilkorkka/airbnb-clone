"use client";

import addPrices from "@/app/actions/become-a-host/step3/addPrices";
import { SetPrice } from "./SetPrice";
import { useParams } from "next/navigation";
import { useActionState, useState } from "react";
import { initialState } from "@/types/Listing";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";
import { useCreateListing } from "@/context/CreateListingContext";
import { getCurrency } from "@/lib/utils";

export const PricingForm = () => {
    const { listing } = useCreateListing();
    const params = useParams();
    const addPricesAction = addPrices.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addPricesAction, initialState);
    const [priceWeekday, setPriceWeekday] = useState(listing?.priceWeekday ?? 200);
    const [priceWeekend, setPriceWeekend] = useState(listing?.priceWeekend ?? 250);

    const currency = getCurrency(listing?.location?.country ?? "");
    
    return (
        <form id={CREATE_LISTING_FORM_ID} className="space-y-6" action={action}>
            <input type="hidden" name="priceWeekday" value={priceWeekday} />
            <input type="hidden" name="priceWeekend" value={priceWeekend} />
            <SetPrice
                title="Weekday"
                basePrice={listing?.priceWeekday ? null : 200}
                price={priceWeekday}
                currency={currency}
                onPriceConverted={(convertedPrice: number) => setPriceWeekday(convertedPrice)}
                onChange={(value: number) => setPriceWeekday(value)}
            />
            <SetPrice
                title="Weekend"
                basePrice={listing?.priceWeekend ? null : 250}
                price={priceWeekend}
                currency={currency}
                onPriceConverted={(convertedPrice: number) => setPriceWeekend(convertedPrice)}
                onChange={(value: number) => setPriceWeekend(value)}
            />
            <NextStepButton pending={pending} />
        </form>
    );
}   