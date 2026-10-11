import { getListingById, getPhotosByListingId } from "@/api/listings";
import { ReturnBackButton } from "@/components/ui/custom/ReturnBackButton";
import { GalleryPhotoBlur } from "@/components/Listing/Gallery/GalleryPhotoBlur";
import { Metadata } from "next";
import { ListingPhoto } from "@/types/Photo";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export async function generateMetadata({
	params,
}: {
	params: Promise<{ id: string }>;
}): Promise<Metadata> {
	const { id } = await params;
	const listing = await getListingById(id);

	return {
		title: listing?.title,
		description: listing?.description,
	};
}

export default async function PhotoGalleryPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	const photos: ListingPhoto[] = await getPhotosByListingId(id);

	return (
		<>
			<div className="flex gap-4 items-center">
				<ReturnBackButton href={`/rooms/${id}`} />
				<h1 className="text-2xl font-semibold">Listing photos</h1>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-2">
				{photos.map((photo) => (
					<div
						key={photo.id}
						className="relative aspect-square md:aspect-4/3"
					>
						<GalleryPhotoBlur src={photo.url} />
					</div>
				))}
			</div>
		</>
	);
}
