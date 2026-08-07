"use client";

import { Card, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useActionState, useState } from "react";
import chooseStructure from "@/app/actions/become-a-host/step1/chooseStructure";
import { useParams } from "next/navigation";
import { useCreateListing } from "@/context/CreateListingContext";
import { useFormStateRedirect } from "@/hooks/useFormStateRedirect";
import { initialState } from "@/types/Listing";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";
import { structureOptions } from "@/constants/structures";

export const Structure = () => {
    const params = useParams();
    const { listing } = useCreateListing();

    const [selectedStructure, setSelectedStructure] = useState(listing?.structure);
    const boundAction = chooseStructure.bind(null, params.id as string);
    const [state, action, pending] = useActionState(boundAction, initialState);
    useFormStateRedirect(state);

    return (
        <form id={CREATE_LISTING_FORM_ID} action={action} className="w-full md:w-fit grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
            <input
                type="hidden"
                name="structure"
                defaultValue={selectedStructure}
            />
            {structureOptions.map((structureOption) => (
                <Card key={structureOption.title} className={cn("w-full md:w-50 p-5 rounded-lg hover:cursor-pointer", selectedStructure === structureOption.title && "border-2 border-primary bg-muted-foreground/5")} onClick={() => setSelectedStructure(structureOption.title)}>
                    <div>
                        {structureOption.icon}
                        <CardTitle className="text-lg">{structureOption.title}</CardTitle>
                    </div>
                </Card>
            ))}
            <NextStepButton pending={pending} />
        </form>
    );
}