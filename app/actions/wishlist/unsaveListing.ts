"use server";

import { unsaveListingFromWishlist } from "@/api/wishlists";
import { getSession } from "@/lib/session";
import { updateTag } from "next/cache";

export async function unsaveListing(listingId: string) {
    const session = await getSession();

    if (!session) {
        throw new Error("Unauthorized");
    }

    try {
        await unsaveListingFromWishlist(listingId, session.access_token);
        updateTag("wishlists");
    } catch (error) {
        throw new Error(error instanceof Error ? error.message : "An error occurred while unsaving the listing.");
    }
} 