import { getListingById } from "@/api/listings";
import { Amenities } from "@/components/Listing/Editor/pages/Amenities/Amenities";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// instant = false: kept intentionally because this route requires authentication before rendering.
export const instant = false;

export const metadata: Metadata = {
	title: "Amenities",
};

export default async function EditAmenitiesPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const [, resolvedParams] = await Promise.all([requireUser(), params]);
	const { id } = resolvedParams;

	const amenities = await getListingById(id).then(
		(listing) => listing.amenities,
	);

	return (
		<div className="h-full">
			<Amenities key={amenities.length} amenities={amenities} />
		</div>
	);
}
