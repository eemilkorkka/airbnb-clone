"use client";

import addPrices from "@/app/actions/become-a-host/step3/addPrices";
import { SetPrice } from "./SetPrice";
import { useParams } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { initialState } from "@/types/Listing";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";
import { countryCodes, countryToCurrency } from "@/constants/regions";
import { useCreateListing } from "@/context/CreateListingContext";

export const PricingForm = () => {
    const { listing } = useCreateListing();
    const params = useParams();
    const addPricesAction = addPrices.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addPricesAction, initialState);
    const [priceWeekday, setPriceWeekday] = useState(listing?.priceWeekday ?? 200);
    const [priceWeekend, setPriceWeekend] = useState(listing?.priceWeekend ?? 250);
    const countryCode = countryCodes[listing?.location?.country ?? ""];
    const currency = countryToCurrency[countryCode as keyof typeof countryToCurrency];
    
    useEffect(() => {
        const convertToCurrency = async (from: string, to: string, amount: number): Promise<number> => {
            const response = await fetch(`https://api.frankfurter.dev/v1/latest?base=${from}&symbols=${to}`);
            const data = await response.json();
            const convertedAmount = parseFloat((amount * data.rates[to]).toFixed(2));

            return convertedAmount;
        }

        const setPrices = async () => {
            const convertedWeekdayPrice = await convertToCurrency("USD", currency, priceWeekday);
            const convertedWeekendPrice = await convertToCurrency("USD", currency, priceWeekend);

            setPriceWeekday(convertedWeekdayPrice);
            setPriceWeekend(convertedWeekendPrice);
        }

        setPrices();
    }, []);

    useEffect(() => {
        if (state.success) {
            console.log("listing created");
        }
    }, [state]);


    return (
        <form id={CREATE_LISTING_FORM_ID} className="space-y-6" action={action}>
            <input type="hidden" name="priceWeekday" value={priceWeekday} />
            <input type="hidden" name="priceWeekend" value={priceWeekend} />
            <SetPrice
                title="Weekday"
                price={priceWeekday}
                onChange={(value: number) => setPriceWeekday(value)}
            />
            <SetPrice
                title="Weekend"
                price={priceWeekend}
                onChange={(value: number) => setPriceWeekend(value)}
            />
            <NextStepButton pending={pending} />
        </form>
    );
}