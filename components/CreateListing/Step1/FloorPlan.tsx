"use client";

import { Counter } from "@/components/Counter";
import { useActionState, useEffect, useState } from "react";
import { BottomNavigation } from "../BottomNavigation";
import addFloorPlan from "@/app/actions/become-a-host/addFloorPlan";
import { useParams, useRouter } from "next/navigation";
import { toastError } from "@/lib/toast";

export const FloorPlan = () => {
    const params = useParams();
    const router = useRouter();

    const [guests, setGuests] = useState(1);
    const [beds, setBeds] = useState(1);
    const [bathrooms, setBathrooms] = useState(1);

    const addFloorPlanAction = addFloorPlan.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addFloorPlanAction, { guests, beds, bathrooms });

    useEffect(() => {
        if (state.success && state.redirectUrl) {
            router.push(state.redirectUrl, { transitionTypes: ["nav-forward"] });
        } else if (state.error) {
            toastError(state.error);
        }
    }, [state]);

    return (
        <form action={action} className="w-full mt-8">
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
            <BottomNavigation />
        </form>
    );
}