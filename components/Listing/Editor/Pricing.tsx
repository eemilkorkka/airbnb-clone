"use client";

import { SetPrice } from "@/components/CreateListing/Step3/SetPrice";
import { useActionState, useState } from "react";
import { PageHeader } from "./PageHeader";
import { SaveChanges } from "./SaveChanges";
import { useParams } from "next/navigation";
import addPrices from "@/app/actions/become-a-host/step3/addPrices";
import { getCurrency } from "@/lib/utils";

interface PricingProps {
    country: string;
    weekdayPrice: number;
    weekendPrice: number;
}

export const Pricing = ({ country, weekdayPrice, weekendPrice }: PricingProps) => {
    const params = useParams();
    const [priceWeekday, setPriceWeekday] = useState(weekdayPrice);
    const [priceWeekend, setPriceWeekend] = useState(weekendPrice);

    const addPricesAction = addPrices.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addPricesAction, {
        success: false,
        error: ""
    });

    const currency = getCurrency(country);
    
    return (
        <form action={action} className="relative h-full">
            <div className="max-w-3xl mx-auto px-8">
                <PageHeader title="Pricing" description="Modify the price of your listing based on if it's a weekday or weekend." />
                <div className="mt-14 space-y-6">
                    <SetPrice
                        title="Weekday"
                        price={priceWeekday}
                        currency={currency}
                        onChange={setPriceWeekday}
                    />
                    <SetPrice
                        title="Weekend"
                        price={priceWeekend}
                        currency={currency}
                        onChange={setPriceWeekend}
                    />
                </div>
            </div>
            <input type="hidden" name="priceWeekday" value={priceWeekday} />
            <input type="hidden" name="priceWeekend" value={priceWeekend} />
            <SaveChanges pending={pending} />
        </form>
    );
}