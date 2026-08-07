"use server";

import { editListing } from "@/api/listings";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidateTag, revalidatePath } from "next/cache";

export default async function choosePrivacyType(
    listingId: string,
    initialState: ListingMutationResponse,
    data: FormData | string
): Promise<ListingMutationResponse> {
    const privacyType = typeof data === "string" ? data : data.get("privacyType") as string;

    const claimsData = await getClaims();
    const session = await getSession();

    if (!claimsData?.claims || !session) {
        return { success: false, error: "Unauthorized." };
    }

    if (!listingId) {
        return { success: false, error: "Listing ID is required" };
    }

    const response = await editListing(listingId, [{
        "op": "replace",
        "path": "/privacyType",
        "value": privacyType
    }], session.access_token);

    const result = await response.json();

    if (!response.ok) {
        return { success: false, error: result.title || "An error occurred." };
    }

    revalidateTag(`listing-${listingId}`, "max");
    revalidatePath(`/become-a-host/${listingId}/privacy-type`);

    return { success: true, redirectUrl: `/become-a-host/${listingId}/location` };
}