import { getPhotosByListingId } from "@/api/listings";
import { GalleryDialog } from "@/components/Listing/GalleryDialog";
import { Photo } from "@/types/Listing";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const photos: Photo[] = await getPhotosByListingId(id);

    return (
        <GalleryDialog photos={photos} />
    );
}