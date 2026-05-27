"use server";

import { API_URL } from "@/constants/general";
import { getSession } from "@/lib/session";
import { revalidateTag, revalidatePath } from "next/cache";

export default async function addAmenities(
    listingId: string,
    initialState: any,
    data: FormData
): Promise<any> {
    const amenities = data.get("amenities") as string;

    const session = await getSession();

    if (!session) {
        return { success: false, error: "Unauthorized." };
    }

    if (!listingId) {
        return { success: false, error: "Listing ID is required" };
    }

    const response = await fetch(`${API_URL}/listings/${listingId}/edit`, {
        method: "PATCH",
        headers: {
            "Content-Type": "application/json-patch+json",
            "Authorization": `Bearer ${session.access_token}`
        },
        body: JSON.stringify([{
            "op": "replace",
            "path": "/amenities",
            "value": amenities.split(",")
        }])
    });

    const result = await response.json();

    if (!response.ok) {
        return { success: false, error: result.title || "An error occurred." };
    }

    revalidateTag(`listing-${listingId}`, "max");
    revalidatePath(`/become-a-host/${listingId}/amenities`);

    return { success: true, redirectUrl: `/become-a-host/${listingId}/photos` };
}