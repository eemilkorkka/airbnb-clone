"use client";

import addAmenities from "@/app/actions/become-a-host/step2/addAmenities";
import { Card, CardTitle } from "@/components/ui/card";
import { GUEST_FAVORITES, SAFETY_ITEMS } from "@/constants/amenities";
import { useCreateListing } from "@/context/CreateListingContext";
import { useFormStateRedirect } from "@/hooks/useFormStateRedirect";
import { cn } from "@/lib/utils";
import { initialState } from "@/types/Listing";
import { useParams } from "next/navigation";
import { useActionState, useState } from "react";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";

export const Amenities = () => {
    const params = useParams();
    const { listing } = useCreateListing();

    const [selectedAmenities, setSelectedAmenities] = useState<string[]>(listing?.amenities ?? []);
    const addAmenitiesAction = addAmenities.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addAmenitiesAction, initialState);
    useFormStateRedirect(state);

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
        <form id={CREATE_LISTING_FORM_ID} action={action} className="mt-8 space-y-10">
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
            <NextStepButton pending={pending} />
        </form>
    );
}