"use server";

import { saveListingToWishlist } from "@/api/wishlists";
import { getSession } from "@/lib/session";
import { updateTag } from "next/cache";

export async function saveListing(wishlistId: string, listingId: string) {
    const session = await getSession();

    if (!session) {
        throw new Error("Unauthorized");
    }
    
    try {
        await saveListingToWishlist(listingId, wishlistId, session.access_token);
        updateTag("wishlists");
    } catch (error) {
        throw new Error(error instanceof Error ? error.message : "An error occurred while saving the listing.");
    }
}