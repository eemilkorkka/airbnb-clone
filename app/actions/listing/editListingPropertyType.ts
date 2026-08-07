"use server";

import { ListingMutationResponse } from "@/types/Listing";
import choosePrivacyType from "../become-a-host/step1/choosePrivacyType";
import chooseStructure from "../become-a-host/step1/chooseStructure";
import { revalidateTag } from "next/cache";

export async function editListingPropertyType(listingId: string, initialState: ListingMutationResponse, formData: FormData) {
    const structure = formData.get("structure") as string;
    const privacyType = formData.get("privacyType") as string;

    console.log("editListingPropertyType called with:", { listingId, structure, privacyType });

    try {
        await chooseStructure(listingId, undefined, structure);
        await choosePrivacyType(listingId, undefined, privacyType);

        revalidateTag(`listing-${listingId}`, "max");

        return { success: true };
    } catch (error) {
        console.log(error);
        return { success: false, error: error instanceof Error ? error.message : "An unknown error occurred." };
    }
}