import { uploadPhotosInitialState } from "@/types/Listing";
import { ListingPhoto } from "@/types/Photo";
import { useState } from "react";

export const useListingPhotos = (photos: ListingPhoto[]) => {
    const cover = photos.find(p => p?.isCover);
    const rest = photos.filter((p): p is ListingPhoto => !!p && !p.isCover);
    const [existingPhotos, setExistingPhotos] = useState<ListingPhoto[]>(cover ? [cover, ...rest] : rest);
    const [newPhotos, setNewPhotos] = useState<File[]>([]);

    const handleUploadSuccess = (uploadState?: typeof uploadPhotosInitialState) => {
        if (!uploadState?.photoUrls) return;

        setExistingPhotos((prev) => {
            const newUrls = uploadState.photoUrls.filter(
                (url) => !prev.some((p) => p.url === url)
            );

            if (newUrls.length === 0) return prev;

            return [
                ...prev,
                ...newUrls.map((url) => ({
                    url,
                    name: url.split("/").pop() ?? "",
                    isCover: false,
                })),
            ];
        });
    }

    return {
        existingPhotos,
        setExistingPhotos,
        newPhotos,
        setNewPhotos,
        handleUploadSuccess
    };
}