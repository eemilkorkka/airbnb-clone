"use client";

import addTitle from "@/app/actions/become-a-host/step2/addTitle";
import { Textarea } from "@/components/ui/textarea";
import { useCreateListing } from "@/context/CreateListingContext";
import { useFormStateRedirect } from "@/hooks/useFormStateRedirect";
import { initialState } from "@/types/Listing";
import { useParams } from "next/navigation";
import { useActionState, useState } from "react";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";

export const Title = () => {
    const params = useParams();
    const { listing } = useCreateListing();

    const [title, setTitle] = useState(listing?.title ?? "");

    const addTitleAction = addTitle.bind(null, params.id as string);
    const [state, action, pending] = useActionState(addTitleAction, initialState);
    useFormStateRedirect(state);

    return (
        <form id={CREATE_LISTING_FORM_ID} action={action}>
            <Textarea
                className="h-45"
                name="title"
                value={title}
                maxLength={50}
                onChange={(e) => setTitle(e.target.value)}
            />
            <div className="text-gray-600 font-semibold mt-4">{title.length}/50</div>
            <NextStepButton pending={pending} />
        </form>
    );
}