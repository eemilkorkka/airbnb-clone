import { getPhotosByListingId } from "@/api/listings";
import { PhotoTour } from "@/components/Listing/Editor/PhotoTour";
import { ListingPhoto } from "@/types/Photo";

export default async function EditPhotosPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const photos: ListingPhoto[] = await getPhotosByListingId(id);

    return (
        <div>
            <PhotoTour photos={photos} />
        </div>
    );
}