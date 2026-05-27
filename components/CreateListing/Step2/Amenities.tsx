"use client";

import addAmenities from "@/app/actions/become-a-host/step2/addAmenities";
import { Card, CardTitle } from "@/components/ui/card";
import { GUEST_FAVORITES, SAFETY_ITEMS } from "@/constants/amenities";
import { useCreateListing } from "@/context/CreateListingContext";
import { toastError } from "@/lib/toast";
import { cn } from "@/lib/utils";
import { initialState } from "@/types/Listing";
import { useParams, useRouter } from "next/navigation";
import { use, useActionState, useEffect, useState } from "react";

export const Amenities = () => {
    const params = useParams();
    const router = useRouter();
    const { listingPromise } = useCreateListing();
    const listing = use(listingPromise);

    const [selectedAmenities, setSelectedAmenities] = useState<string[]>(listing.amenities ?? []);
    const addAmenitiesAction = addAmenities.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addAmenitiesAction, initialState);

    useEffect(() => {
        if (state.success && state.redirectUrl) {
            router.push(state.redirectUrl, { transitionTypes: ["nav-forward"] });
        } else if (state.error) {
            toastError(state.error);
        }
    }, [state]);

    const handleSelectAmenity = (amenity: string) => {
        setSelectedAmenities((prev) => {
            if (prev.includes(amenity)) {
                return prev.filter(a => a !== amenity);
            } else {
                return [...prev, amenity];
            }
        });
    }

    return (
        <form id="create-listing-form" action={action} className="mt-8 space-y-10">
            <div className="space-y-6">
                <p className="text-xl font-semibold">What about these guest favorites?</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {GUEST_FAVORITES.map((amenity) => (
                        <Card key={amenity.title} className={cn("flex w-full p-4 rounded-lg hover:cursor-pointer", selectedAmenities.some((title) => title === amenity.title) && "border-2 border-primary bg-muted-foreground/5")} onClick={() => handleSelectAmenity(amenity.title)}>
                            <div className="h-full flex flex-col">
                                <div className="flex-1">{amenity.icon}</div>
                                <CardTitle className="text-lg mt-2">{amenity.title}</CardTitle>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
            <div className="space-y-6">
                <p className="text-xl font-semibold">Do you have any of these safety items?</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {SAFETY_ITEMS.map((amenity) => (
                        <Card key={amenity.title} className={cn("flex w-full p-4 rounded-lg hover:cursor-pointer", selectedAmenities.some((title) => title === amenity.title) && "border-2 border-primary bg-muted-foreground/5")} onClick={() => handleSelectAmenity(amenity.title)}>
                            <div className="h-full flex flex-col">
                                <div className="flex-1">{amenity.icon}</div>
                                <CardTitle className="text-lg mt-2">{amenity.title}</CardTitle>
                            </div>
                        </Card>
                    ))}
                </div>
            </div>
            <input type="hidden" name="amenities" value={selectedAmenities.join(",")} />
        </form>
    );
}