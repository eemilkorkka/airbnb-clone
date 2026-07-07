"use server";

import { editListing } from "@/api/listings";
import { getSession } from "@/lib/session";
import { getUser } from "@/lib/user";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidateTag, revalidatePath } from "next/cache";

export default async function addAmenities(
    listingId: string,
    initialState: ListingMutationResponse,
    data: FormData
): Promise<ListingMutationResponse> {
    const amenities = data.get("amenities") as string;

    const session = await getSession();
    const user = await getUser();

    if (!user || !session) {
        return { success: false, error: "Unauthorized." };
    }

    if (!listingId) {
        return { success: false, error: "Listing ID is required" };
    }

    const response = await editListing(listingId, [{
        "op": "replace",
        "path": "/amenities",
        "value": amenities.split(",")
    }], session.access_token);

    const result = await response.json();

    if (!response.ok) {
        return { success: false, error: result.title || "An error occurred." };
    }

    revalidateTag(`listing-${listingId}`, "max");
    revalidatePath(`/become-a-host/${listingId}/amenities`);

    return { success: true, redirectUrl: `/become-a-host/${listingId}/photos` };
}