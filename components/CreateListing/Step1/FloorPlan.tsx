"use client";

import { Counter } from "@/components/ui/custom/Counter";
import { useActionState, useState } from "react";
import addFloorPlan from "@/app/actions/become-a-host/step1/addFloorPlan";
import { useParams } from "next/navigation";
import { initialState } from "@/types/Listing";
import { useCreateListing } from "@/context/CreateListingContext";
import { useFormStateRedirect } from "@/hooks/useFormStateRedirect";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";

export const FloorPlan = () => {
    const { listing } = useCreateListing();
    const params = useParams();
    
    const [guests, setGuests] = useState(listing?.guests ?? 1);
    const [beds, setBeds] = useState(listing?.beds ?? 1);
    const [bathrooms, setBathrooms] = useState(listing?.bathrooms ?? 1);

    const addFloorPlanAction = addFloorPlan.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addFloorPlanAction, initialState);
    useFormStateRedirect(state);

    return (
        <form id={CREATE_LISTING_FORM_ID} action={action} className="w-full mt-8">
            <input type="hidden" name="guests" defaultValue={guests} />
            <input type="hidden" name="beds" defaultValue={beds} />
            <input type="hidden" name="bathrooms" defaultValue={bathrooms} />
            <div className="py-6 border-b flex items-center justify-between">
                Guests
                <Counter
                    value={guests}
                    onIncrement={() => setGuests(guests + 1)}
                    onDecrement={() => setGuests(guests - 1)}
                    maxValue={16}
                    showSuffix={true}
                />
            </div>
            <div className="py-6 border-b flex items-center justify-between">
                Beds
                <Counter
                    value={beds}
                    onIncrement={() => setBeds(beds + 1)}
                    onDecrement={() => setBeds(beds - 1)}
                />
            </div>
            <div className="py-6 flex items-center justify-between">
                Bathrooms
                <Counter 
                    value={bathrooms}
                    onIncrement={() => setBathrooms(bathrooms + 1)}
                    onDecrement={() => setBathrooms(bathrooms - 1)}
                />
            </div>
            <NextStepButton pending={pending} />
        </form>
    );
}