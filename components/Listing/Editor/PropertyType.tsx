"use client";

import { NativeSelect } from "@/components/ui/custom/NativeSelect";
import { NativeSelectOption } from "@/components/ui/native-select";
import { placeTypes } from "@/constants/place-types";
import { structureOptions } from "@/constants/structures";
import { useActionState, useState } from "react";
import { SaveChanges } from "./SaveChanges";
import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton";
import { editListingPropertyType } from "@/app/actions/listing/editListingPropertyType";
import { useParams } from "next/navigation";

interface PropertyTypeProps {
    structure: string;
    privacyType: string;
}

export const PropertyType = ({ structure, privacyType }: PropertyTypeProps) => {
    const params = useParams();
    const [structureState, setStructureState] = useState(structure);
    const [privacyTypeState, setPrivacyTypeState] = useState(privacyType);

    const editPropertyTypeAction = editListingPropertyType.bind(null, params.id as string);
    const [state, action, pending] = useActionState(editPropertyTypeAction, {
        success: false,
        error: ""
    });

    return (
        <form action={action} className="relative h-full">
            <div className="max-w-3xl mx-auto px-8">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="lg:hidden">
                            <ReturnBackButton />
                        </div>
                        <h1 className="font-semibold text-3xl">Property type</h1>
                    </div>
                    <p className="text-muted-foreground">Modify the structure and privacy type of your property.</p>
                </div>
                <div className="mt-14 space-y-8">
                    <NativeSelect
                        placeholder="Structure type"
                        value={structureState}
                        onChange={(e) => setStructureState(e.target.value)}
                    >
                        {structureOptions.map((option) => (
                            <NativeSelectOption key={option.title} value={option.title} className="text-base">
                                {option.title}
                            </NativeSelectOption>
                        ))}
                    </NativeSelect>
                    <NativeSelect
                        placeholder="Place type"
                        value={privacyTypeState}
                        onChange={(e) => setPrivacyTypeState(e.target.value)}
                    >
                        {placeTypes.map((option) => (
                            <NativeSelectOption key={option.title} value={option.title} className="text-base">
                                {option.title}
                            </NativeSelectOption>
                        ))}
                    </NativeSelect>
                </div>
            </div>
            <input type="hidden" name="structure" defaultValue={structureState} />
            <input type="hidden" name="privacyType" defaultValue={privacyTypeState} />
            <SaveChanges pending={pending} />
        </form>
    );
}