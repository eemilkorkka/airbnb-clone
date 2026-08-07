"use server";

import { saveListingToWishlist } from "@/api/wishlists";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { updateTag } from "next/cache";

export async function saveListing(wishlistId: string, listingId: string) {
    const claimsData = await getClaims();
    const session = await getSession();

    if (!claimsData?.claims || !session) {
        throw new Error("Unauthorized");
    }
    
    try {
        await saveListingToWishlist(listingId, wishlistId, session.access_token);
        updateTag("wishlists");
        updateTag(`wishlist-${wishlistId}`);
    } catch (error) {
        throw new Error(error instanceof Error ? error.message : "An error occurred while saving the listing.");
    }
}