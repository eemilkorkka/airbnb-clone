import { getPhotosByListingId } from "@/api/listings";
import { GalleryDialog } from "@/components/Listing/Gallery/GalleryDialog";
import { ListingPhoto } from "@/types/Photo";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const photos: ListingPhoto[] = await getPhotosByListingId(id);

    return (
        <GalleryDialog photos={photos} />
    );
}