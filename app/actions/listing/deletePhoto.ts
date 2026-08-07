"use server";

import { deletePhotoByURL } from "@/api/photos";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { createClient } from "@/lib/supabase/server-client";
import { updateTag } from "next/cache";
import { cookies } from "next/headers";

export async function deletePhoto(listingId: string, photoURL: string) {
    const claimsData = await getClaims();
    const session = await getSession();
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    if (!claimsData?.claims || !session) {
        return { success: false, error: "Unauthorized." };
    }

    try {
        const { error } = await supabase.storage
            .from("Airbnb")
            .remove([`${claimsData?.claims.sub}/${listingId}/${photoURL.split("/").pop()}`]);

        if (error) {
            console.error("Error deleting photo from Supabase storage:", error);
            return { success: false, error: error.message };
        }
        
        await deletePhotoByURL(photoURL, session.access_token);
        updateTag(`listing-${listingId}`);
        updateTag(`listing-${listingId}-photos`);

        return { success: true };
    } catch (error) {
        console.error("Error deleting photo:", error);
        return { success: false, error: error instanceof Error ? error.message : "Unknown error" };
    }
}