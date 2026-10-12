import { getPhotosByListingId } from "@/api/listings";
import { GalleryDialog } from "@/components/Listing/Gallery/GalleryDialog";
import { ListingPhoto } from "@/types/Photo";

import { Suspense } from "react";

export default function Page({ params }: { params: Promise<{ id: string }> }) {
    return (
        <Suspense fallback={null}>
            <GalleryModalContent params={params} />
        </Suspense>
    );
}

async function GalleryModalContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const photos: ListingPhoto[] = await getPhotosByListingId(id);

    return (
        <GalleryDialog photos={photos} />
    );
}