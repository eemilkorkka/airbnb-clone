"use server";

import { createWishlist } from "@/api/wishlists";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { updateTag } from "next/cache";

export async function createWishlistAction(title: string, listingId: string) {
    const claimsData = await getClaims();
    const session = await getSession();

    if (!claimsData?.claims || !session) {
        throw new Error("Unauthorized");
    }

    try {
        await createWishlist({ title, listingId }, session.access_token);
        updateTag("wishlists");
    } catch (error) {
        console.error("Error creating wishlist:", error);
        throw new Error("Failed to create wishlist");
    }
}