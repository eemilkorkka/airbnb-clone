import { getListingById } from "@/api/listings";
import { Location } from "@/components/Listing/Editor/pages/Location";
import { requireUser } from "@/lib/claims";
import { Metadata } from "next";

// instant = false: kept intentionally because this route requires authentication before rendering.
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
