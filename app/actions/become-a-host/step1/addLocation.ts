"use server";

import { API_URL } from "@/constants/general";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidateTag, revalidatePath } from "next/cache";

export default async function addLocation(
    listingId: string,
    initialState: ListingMutationResponse,
    data: FormData
): Promise<ListingMutationResponse> {
    const country = data.get("country") as string;
    const city = (data.get("city") as string).trim();
    const address = (data.get("address") as string).trim();
    const latitude = parseFloat(data.get("latitude") as string);
    const longitude = parseFloat(data.get("longitude") as string);

    const claimsData = await getClaims();
    const session = await getSession();

    if (!claimsData?.claims || !session) {
        return { success: false, error: "Unauthorized." };
    }

    if (!listingId) {
        return { success: false, error: "Listing ID is required" };
    }

    const response = await fetch(`${API_URL}/locations`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${session.access_token}`
        },
        body: JSON.stringify({
            listingId,
            country,
            city,
            address,
            longitude,
            latitude
        })
    });

    const result = await response.json();

    if (!response.ok) {
        return { success: false, error: result.title || "An error occurred." };
    }

    revalidateTag(`listing-${listingId}`, "max");
    revalidatePath(`/become-a-host/${listingId}/location`);

    return { success: true, redirectUrl: `/become-a-host/${listingId}/floor-plan` };
}