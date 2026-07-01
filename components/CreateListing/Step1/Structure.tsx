"use client";

import { Card, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { barn, cabin, farm, windmill } from "@lucide/lab";
import { Building, Caravan, Castle, Coffee, Hotel, House, Icon, Sailboat, TentTree } from "lucide-react";
import { useActionState, useState } from "react";
import chooseStructure from "@/app/actions/become-a-host/step1/chooseStructure";
import { useParams } from "next/navigation";
import { useCreateListing } from "@/context/CreateListingContext";
import { useFormStateRedirect } from "@/hooks/useFormStateRedirect";
import { initialState } from "@/types/Listing";
import { NextStepButton } from "../NextStepButton";
import { CREATE_LISTING_FORM_ID } from "@/constants/general";

const structureOptions = [
    {
        title: "House",
        icon: <House className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Apartment",
        icon: <Building className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Barn",
        icon: <Icon iconNode={barn} className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Bed & breakfast",
        icon: <Coffee className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Boat",
        icon: <Sailboat className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Cabin",
        icon: <Icon iconNode={cabin} className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Castle",
        icon: <Castle className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Camper/RV",
        icon: <Caravan className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Hotel",
        icon: <Hotel className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Farm",
        icon: <Icon iconNode={farm} className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Tent",
        icon: <TentTree className="size-7" strokeWidth="1.5" />
    },
    {
        title: "Windmill",
        icon: <Icon iconNode={windmill} className="size-7" strokeWidth="1.5" />
    }
];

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