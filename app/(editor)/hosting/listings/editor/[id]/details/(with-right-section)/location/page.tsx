import { getListingById } from "@/api/listings";
import { Location } from "@/components/Listing/Editor/pages/Location";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// Remove this opt-out after verifying the segment passes validation without it.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

export const metadata: Metadata = {
	title: "Location",
};

export default async function EditLocationPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const [, resolvedParams] = await Promise.all([requireUser(), params]);
	const { id } = resolvedParams;

	const location = await getListingById(id).then(
		(listing) => listing.location,
	);

	return (
		<div className="h-full">
			<Location locationData={location} />
		</div>
	);
}
