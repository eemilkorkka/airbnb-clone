import { getListingById } from "@/api/listings";
import { PhotoTour } from "@/components/Listing/Editor/pages/PhotoTour";
import { requireUser } from "@/lib/claims";
import { ListingPhoto } from "@/types/Photo";
import { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
	title: "Photo tour",
};

export default async function EditPhotosPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;
	await requireUser();

	const photos: ListingPhoto[] = await getListingById(id).then(
		(listing) => listing.photos,
	);

	return (
		<div>
			<PhotoTour photos={photos} />
		</div>
	);
}
