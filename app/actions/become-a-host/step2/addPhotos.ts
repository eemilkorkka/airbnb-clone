"use server";

import { API_URL } from "@/constants/general";
import { getClaims } from "@/lib/claims";
import { getSession } from "@/lib/session";
import { createClient } from "@/lib/supabase/server-client";
import { ListingMutationResponse } from "@/types/Listing";
import { revalidateTag, revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export default async function addPhotos(
    listingId: string,
    initialState: ListingMutationResponse,
    data: FormData
): Promise<ListingMutationResponse> {
    const photos = data.get("photos") as string;
    const photosArray = photos.split("&").filter(Boolean);

    const claimsData = await getClaims();
    const session = await getSession();

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    if (!claimsData?.claims || !session) {
        return { success: false, error: "Unauthorized." };
    }

    if (!listingId) {
        return { success: false, error: "Listing ID is required" };
    }

    if (photosArray.length === 0) {
        return { success: false, error: "At least one photo is required." };
    }

    try {
        await Promise.all(photosArray.map(async (photoUrl, index) => {
            const response = await fetch(`${API_URL}/photos`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${session.access_token}`
                },
                body: JSON.stringify({
                    listingId,
                    url: photoUrl,
                    isCover: index === 0
                })
            });

            if (!response.ok) {
                const result = await response.json();

                if (response.status === 409) {
                    return;
                }

                await supabase.storage
                    .from("Airbnb")
                    .remove([photoUrl.replace(`${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_URL}/`, "")]);

                throw new Error(result.title || "An error occurred while uploading photos.");
            }
        }));
    } catch (error: unknown) {
        return {
            success: false,
            error: error instanceof Error ? error.message : "An error occurred.",
        };
    }

    revalidateTag(`listing-${listingId}`, "max");
    revalidateTag(`listing-${listingId}-photos`, "max");
    revalidatePath(`/become-a-host/${listingId}/photos`);

    return { success: true, redirectUrl: `/become-a-host/${listingId}/title` };
}