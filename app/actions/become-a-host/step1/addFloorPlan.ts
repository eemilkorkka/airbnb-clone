"use server";

import { API_URL } from "@/constants/general";
import { getSession } from "@/lib/session";
import { revalidateTag, revalidatePath } from "next/cache";

export default async function addFloorPlan(
    listingId: string,
    initialState: any,
    data: FormData
): Promise<any> {
    const guests = data.get("guests") as string;
    const beds = data.get("beds") as string;
    const bathrooms = data.get("bathrooms") as string;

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
        }])
    });

    const result = await response.json();

    if (!response.ok) {
        return { success: false, error: result.title || "An error occurred." };
    }

    revalidateTag(`listing-${listingId}`, "max");
    revalidatePath(`/become-a-host/${listingId}/floor-plan`);

    return { success: true, redirectUrl: `/become-a-host/${listingId}/stand-out` };
}