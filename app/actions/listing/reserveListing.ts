"use server";

import { getClaims } from "@/lib/claims";
import { reserveListing } from "@/api/reservations";
import { getSession } from "@/lib/session";
import { updateTag } from "next/cache";

export async function reserveListingAction(listingId: string, initialState: { success: boolean, error?: string }, formData: FormData) {
    const claimsData = await getClaims();
    const session = await getSession();
    
    if (!claimsData?.claims || !session) {
        return { success: false, error: "Unauthorized." };
    }

    try {
        await reserveListing(listingId, formData, session.access_token);
        updateTag(`listing-${listingId}`);

        return { success: true };
    } catch (error) {
        return { success: false, error: error instanceof Error ? error.message : "An unknown error occurred." };
    }
}