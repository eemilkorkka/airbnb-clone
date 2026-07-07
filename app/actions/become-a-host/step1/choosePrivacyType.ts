"use server";

import { editListing } from "@/api/listings";
import { getSession } from "@/lib/session";
import { getUser } from "@/lib/user";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidateTag, revalidatePath } from "next/cache";

export default async function choosePrivacyType(
    listingId: string,
    initialState: ListingMutationResponse,
    data: FormData
): Promise<ListingMutationResponse> {
    const privacyType = data.get("privacyType") as string;

    const user = await getUser();
    const session = await getSession();

    if (!user || !session) {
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