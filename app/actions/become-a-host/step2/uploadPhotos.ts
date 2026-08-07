"use server";

import { createClient } from "@/lib/supabase/server-client";
import { getClaims } from "@/lib/claims";
import { ListingMutationResponse, uploadPhotosInitialState } from "@/types/Listing";
import { cookies } from "next/headers";

export default async function uploadPhotos(
    listingId: string,
    prevState: ListingMutationResponse,
    data: FormData
): Promise<typeof uploadPhotosInitialState> {
    const claimsData = await getClaims();

    if (!claimsData?.claims) {
        return { success: false, error: "Unauthorized.", photoUrls: [] };
    }

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const photos = data.getAll("photos-upload") as File[];

    try {
        const uploadedPhotoUrls = await Promise.allSettled(
            photos.map(async (photo) => {
                const { data, error } = await supabase.storage
                    .from("Airbnb")
                    .upload(`${claimsData.claims.sub}/${listingId}/${Date.now()}-${photo.name}.${photo.type.split('/')[1]}`, photo, {
                        cacheControl: "3600",
                    });

                if (error) {
                    console.log("error happened whilst uploading photos: " + error);
                    throw new Error(error.message);
                }

                return `${process.env.NEXT_PUBLIC_SUPABASE_BUCKET_URL}/${data.path}`;
            })
        );

        const successfulUploads = uploadedPhotoUrls.filter((result) => result.status === "fulfilled") as PromiseFulfilledResult<string>[];
        
        return { success: true, photoUrls: successfulUploads.map((result) => result.value), error: "" };

    } catch (error) {
        return { success: false, error: error instanceof Error ? error.message : "An error occurred while uploading photos.", photoUrls: [] };
    }
}