"use server";

import { editListing } from "@/api/listings";
import { getSession } from "@/lib/session";
import { getUser } from "@/lib/user";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidatePath, revalidateTag } from "next/cache";

export default async function addPrices(
    listingId: string,
    initialState: ListingMutationResponse,
    data: FormData
): Promise<ListingMutationResponse> {
    const priceWeekday = data.get("priceWeekday") as string;
    const priceWeekend = data.get("priceWeekend") as string;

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
        "path": "/priceWeekday",
        "value": parseFloat(priceWeekday)
    }, {
        "op": "replace",
        "path": "/priceWeekend",
        "value": parseFloat(priceWeekend)
    }], session.access_token);

    const result = await response.json();

    if (!response.ok) {
        return { success: false, error: result.title || "An error occurred." };
    }

    revalidateTag(`listing-${listingId}`, "max");
    revalidatePath(`/become-a-host/${listingId}/pricing`);

    return { success: true, redirectUrl: `/become-a-host/${listingId}/photos` };
}