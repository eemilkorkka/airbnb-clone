import { getListingById } from "@/api/listings";
import { Amenities } from "@/components/Listing/Editor/pages/Amenities/Amenities";

export default async function EditAmenitiesPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const { id } = await params;

	const amenities = await getListingById(id).then(
		(listing) => listing.amenities,
	);

	return (
		<div className="h-full">
			<Amenities key={amenities.length} amenities={amenities} />
		</div>
	);
}
