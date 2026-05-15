"use client";

import { DoorClosed, House } from "lucide-react";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { use, useActionState, useEffect, useState } from "react";
import { BottomNavigation } from "../BottomNavigation";
import { useCreateListing } from "@/context/CreateListingContext";
import { useParams, useRouter } from "next/navigation";
import choosePrivacyType from "@/app/actions/become-a-host/choosePrivacyType";
import { initialState } from "@/types/Listing";
import { toastError } from "@/lib/toast";

const placeTypes = [
    {
        title: "An entire place",
        description: "Guests have the whole place to themselves.",
        icon: <House className="size-7" strokeWidth="1.5" />
    },
    {
        title: "A room",
        description: "Guests have their own room in a home, plus access to shared spaces.",
        icon: <DoorClosed className="size-7" strokeWidth="1.5" />
    },
    {
        title: "A shared room in a hostel",
        description: "Guests sleep in a shared room in a professionally managed hostel with staff onsite 24/7.",
        icon: <House className="size-7" strokeWidth="1.5" />
    }
];

export const PrivacyType = () => {
    const listingPromise = useCreateListing();
    const listing = use(listingPromise);
    const router = useRouter();
    const params = useParams();

    const [privacyType, setPrivacyType] = useState(listing.privacyType);
    const boundAction = choosePrivacyType.bind(null, params.id as string);
    const [state, action, pending] = useActionState(boundAction, initialState);

    useEffect(() => {
        if (state.success && state.redirectUrl) {
            router.push(state.redirectUrl, { transitionTypes: ["nav-forward"] });
        } else if (state.error) {
            toastError(state.error);
        }
    }, [state]);

    return (
        <form action={action} className="w-full md:w-fit mt-8 space-y-4">
            <input
                type="hidden"
                name="privacyType"
                value={privacyType}
            />
            {placeTypes.map((place) => (
                <Card key={place.title} className={cn("w-full p-5 rounded-lg hover:cursor-pointer", privacyType === place.title && "border-2 border-primary bg-muted-foreground/5")} onClick={() => setPrivacyType(place.title)}>
                    <div className="flex gap-4 justify-between items-center">
                        <div>
                            <CardTitle className="text-lg">{place.title}</CardTitle>
                            <CardDescription className="max-w-md">{place.description}</CardDescription>
                        </div>
                        <div>
                            {place.icon}
                        </div>
                    </div>
                </Card>
            ))}
            <BottomNavigation />
        </form>
    );
}