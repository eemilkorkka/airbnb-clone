"use server";

import { createWishlist } from "@/api/wishlists";
import { getSession } from "@/lib/session";
import { updateTag } from "next/cache";

export async function createWishlistAction(title: string, listingId: string) {
    const session = await getSession();

    if (!session) {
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