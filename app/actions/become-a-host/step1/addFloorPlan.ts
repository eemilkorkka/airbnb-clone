"use server";

import { editListing } from "@/api/listings";
import { getSession } from "@/lib/session";
import { getClaims } from "@/lib/claims";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidateTag, revalidatePath } from "next/cache";

export default async function addFloorPlan(
    listingId: string,
    initialState: ListingMutationResponse,
    data: FormData
): Promise<ListingMutationResponse> {
    const guests = data.get("guests") as string;
    const beds = data.get("beds") as string;
    const bathrooms = data.get("bathrooms") as string;

    const claimsData = await getClaims();
    const session = await getSession();

    if (!claimsData?.claims || !session) {
        return { success: false, error: "Unauthorized." };
    }

    if (!listingId) {
        return { success: false, error: "Listing ID is required" };
    }

    const response = await editListing(listingId, [
        {
            "op": "replace",
            "path": "/guests",
            "value": guests
        }, {
            "op": "replace",
            "path": "/beds",
            "value": beds
        }, {
            "op": "replace",
            "path": "/bathrooms",
            "value": bathrooms
        }
    ], session?.access_token);
    
    const result = await response.json();

    if (!response.ok) {
        return { success: false, error: result.title || "An error occurred." };
    }

    revalidateTag(`listing-${listingId}`, "max");
    revalidatePath(`/become-a-host/${listingId}/floor-plan`);

    return { success: true, redirectUrl: `/become-a-host/${listingId}/stand-out` };
}