import { getPhotosByListingId } from "@/api/listings";
import { GalleryDialog } from "@/components/Listing/Gallery/GalleryDialog";
import { ListingPhoto } from "@/types/Photo";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const photos: ListingPhoto[] = await getPhotosByListingId(id);

    return (
        <GalleryDialog photos={photos} />
    );
}