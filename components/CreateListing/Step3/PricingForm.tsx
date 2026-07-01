"use client";

import addPrices from "@/app/actions/become-a-host/step3/addPrices";
import { SetPrice } from "./SetPrice";
import { useParams } from "next/navigation";
import { useActionState, useState } from "react";
import { initialState } from "@/types/Listing";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";

export const PricingForm = () => {
    const params = useParams();
    const addPricesAction = addPrices.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addPricesAction, initialState);
    const [priceWeekday, setPriceWeekday] = useState(250);
    const [priceWeekend, setPriceWeekend] = useState(200);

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