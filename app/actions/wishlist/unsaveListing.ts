"use server";

import { unsaveListingFromWishlist } from "@/api/wishlists";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { updateTag } from "next/cache";

export async function unsaveListing(listingId: string, wishlistId?: string | undefined) {
    const claimsData = await getClaims();
    const session = await getSession();

    if (!claimsData?.claims || !session) {
        throw new Error("Unauthorized");
    }

    try {
        await unsaveListingFromWishlist(listingId, session.access_token);
        updateTag("wishlists");
        updateTag(`wishlist-${wishlistId}`);
    } catch (error) {
        throw new Error(error instanceof Error ? error.message : "An error occurred while unsaving the listing.");
    }
} 