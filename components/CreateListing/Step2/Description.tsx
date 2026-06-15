"use client";

import addDescription from "@/app/actions/become-a-host/step2/addDescription";
import { Textarea } from "@/components/ui/textarea";
import { useCreateListing } from "@/context/CreateListingContext";
import { useFormStateRedirect } from "@/hooks/useFormStateRedirect";
import { initialState } from "@/types/Listing";
import { useParams } from "next/navigation";
import { useActionState, useState } from "react";

export const Description = () => {
    const params = useParams();
    const { listing } = useCreateListing();

    const [description, setDescription] = useState(listing.description ?? "");

    const addDescriptionAction = addDescription.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addDescriptionAction, initialState);
    useFormStateRedirect(state);

    return (
        <form id="create-listing-form" action={action} className="max-w-xl w-full">
            <Textarea
                className="h-70"
                name="description"
                value={description}
                maxLength={500}
                onChange={(e) => setDescription(e.target.value)}
            />
            <div className="text-gray-600 font-semibold mt-4">{description.length}/500</div>
        </form>
    );
}